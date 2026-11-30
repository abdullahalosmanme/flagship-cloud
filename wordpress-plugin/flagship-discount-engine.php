<?php
/**
 * Plugin Name: FlagShip Engine — Dynamic Feature Flags & Discounts
 * Plugin URI: https://github.com/abdullahalosmanme/flagship-cloud
 * Description: Connects WooCommerce (webnexifyit.com/store) with FlagShip Cloud Engine. Applies real-time DIU Student discounts (@diu.edu.bd) on typing email, and Digital Gateway bonuses (woo_bkash, woo_nagad 10%) vs Cash on Delivery.
 * Version: 2.0.0
 * Author: Abdullah Al Osman (Student ID: 0242310005101460)
 * Author URI: https://daffodilvarsity.edu.bd
 * Text Domain: flagship-engine
 * Domain Path: /languages
 * Requires at least: 5.8
 * Requires PHP: 7.4
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

class FlagShip_Engine_Plugin {

    private static $instance = null;
    private $option_key = 'flagship_engine_settings';

    public static function get_instance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function __construct() {
        // Admin menu & settings
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('admin_init', array($this, 'register_settings'));

        // 1. Capture checkout update via WooCommerce official AJAX hook
        add_action('woocommerce_checkout_update_order_review', array($this, 'capture_checkout_ajax_data'), 10, 1);

        // 2. High-priority fee calculation (Priority 9999 so no other coupon plugin overrides it)
        add_action('woocommerce_cart_calculate_fees', array($this, 'apply_flagship_discounts'), 9999, 1);

        // 3. Checkout notification banner
        add_action('woocommerce_before_checkout_form', array($this, 'display_checkout_notices'), 5);

        // 4. Live JavaScript: Instantly refresh checkout when user types email or picks bKash/Nagad
        add_action('wp_footer', array($this, 'checkout_ajax_refresh_script'), 999);
    }

    /**
     * Add FlagShip Admin Menu in WordPress Dashboard
     */
    public function add_admin_menu() {
        add_options_page(
            'FlagShip Engine Settings',
            'FlagShip Engine ⚡',
            'manage_options',
            'flagship-engine',
            array($this, 'render_settings_page')
        );
    }

    /**
     * Register Plugin Settings
     */
    public function register_settings() {
        register_setting($this->option_key, $this->option_key);
    }

    /**
     * Settings Page in WordPress Admin
     */
    public function render_settings_page() {
        $options = $this->get_plugin_options();
        ?>
        <div class="wrap" style="max-width: 850px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
            <div style="background: #fff; padding: 26px; border-radius: 14px; box-shadow: 0 4px 15px rgba(0,0,0,0.04); border: 1px solid #e2e8f0; margin-top: 20px;">
                <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 20px;">
                    <div>
                        <h1 style="font-size: 20px; font-weight: 700; color: #0f172a; margin: 0;">FlagShip Feature-Flag Cloud Connector</h1>
                        <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Connected Store: <strong>webnexifyit.com/store</strong> | Author: Abdullah Al Osman</p>
                    </div>
                    <span style="background: #e0f2fe; color: #0369a1; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600;">v2.0.0 Active</span>
                </div>

                <form method="post" action="options.php">
                    <?php settings_fields($this->option_key); ?>
                    
                    <table class="form-table" style="margin-top: 0;">
                        <tr>
                            <th scope="row" style="font-weight: 600;">Enable FlagShip Engine</th>
                            <td>
                                <label>
                                    <input type="checkbox" name="<?php echo $this->option_key; ?>[enabled]" value="yes" <?php checked($options['enabled'], 'yes'); ?>>
                                    Active (Evaluates live discounts on WooCommerce Cart & Checkout)
                                </label>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">FlagShip API Endpoint</th>
                            <td>
                                <input type="url" name="<?php echo $this->option_key; ?>[api_url]" value="<?php echo esc_attr($options['api_url']); ?>" class="regular-text" style="width: 100%; border-radius: 6px;">
                                <p class="description">Your FlagShip Cloud API Endpoint URL hosted on Vercel.</p>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">Secret API Key</th>
                            <td>
                                <input type="password" name="<?php echo $this->option_key; ?>[api_key]" value="<?php echo esc_attr($options['api_key']); ?>" class="regular-text" style="width: 100%; border-radius: 6px;">
                                <p class="description">Authorization Key: <code>flg_sec_diu_smart_canteen_2026</code></p>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">DIU Student Discount (%)</th>
                            <td>
                                <input type="number" name="<?php echo $this->option_key; ?>[diu_discount_pct]" value="<?php echo esc_attr($options['diu_discount_pct']); ?>" min="1" max="100" style="width: 100px; border-radius: 6px;"> %
                                <p class="description">Applied automatically as soon as customer types a <code>@diu.edu.bd</code> email.</p>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">bKash/Nagad Bonus (%)</th>
                            <td>
                                <input type="number" name="<?php echo $this->option_key; ?>[digital_discount_pct]" value="<?php echo esc_attr($options['digital_discount_pct']); ?>" min="1" max="100" style="width: 100px; border-radius: 6px;"> %
                                <p class="description">Applied when customer selects bKash or Nagad (manual/online) instead of Cash on Delivery.</p>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">Digital Gateway Keywords</th>
                            <td>
                                <input type="text" name="<?php echo $this->option_key; ?>[digital_keywords]" value="<?php echo esc_attr($options['digital_keywords']); ?>" class="large-text" style="border-radius: 6px;">
                                <p class="description">Active gateways on webnexifyit: <code>woo_bkash, woo_nagad, bkash, nagad, rocket</code>.</p>
                            </td>
                        </tr>
                    </table>

                    <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
                        <?php submit_button('Save FlagShip Settings', 'primary', 'submit', false); ?>
                    </div>
                </form>
            </div>
        </div>
        <?php
    }

    private function get_plugin_options() {
        $saved = get_option($this->option_key);
        $defaults = array(
            'api_url' => 'https://flagship-cloud.vercel.app/api/v1/evaluate',
            'api_key' => 'flg_sec_diu_smart_canteen_2026',
            'enabled' => 'yes',
            'diu_discount_pct' => 25,
            'digital_discount_pct' => 10,
            'digital_keywords' => 'woo_bkash, woo_nagad, bkash, nagad, rocket, card, personal, send_money'
        );

        if (!is_array($saved)) {
            return $defaults;
        }
        return wp_parse_args($saved, $defaults);
    }

    /**
     * Official WooCommerce AJAX order review hook to capture billing email in real-time
     */
    public function capture_checkout_ajax_data($post_data) {
        if (!empty($post_data)) {
            parse_str($post_data, $data);
            if (!empty($data['billing_email']) && WC()->session) {
                WC()->session->set('flagship_billing_email', strtolower(trim(sanitize_email($data['billing_email']))));
            }
            if (!empty($data['payment_method']) && WC()->session) {
                WC()->session->set('chosen_payment_method', sanitize_text_field($data['payment_method']));
            }
        }
    }

    /**
     * Apply real-time discounts on WooCommerce Cart/Checkout
     */
    public function apply_flagship_discounts($cart) {
        if (is_admin() && !defined('DOING_AJAX')) return;

        $options = $this->get_plugin_options();
        if (isset($options['enabled']) && $options['enabled'] !== 'yes') return;

        $cart_subtotal = $cart->get_subtotal();
        if ($cart_subtotal <= 0) return;

        // 1. Get Customer Email (From session, logged in user, or POST)
        $user_email = '';
        if (WC()->session) {
            $user_email = WC()->session->get('flagship_billing_email');
        }

        if (empty($user_email) && is_user_logged_in()) {
            $current_user = wp_get_current_user();
            $user_email = strtolower(trim($current_user->user_email));
        }

        if (empty($user_email) && !empty($_POST['billing_email'])) {
            $user_email = strtolower(trim(sanitize_email($_POST['billing_email'])));
        }

        if (empty($user_email) && !empty($_POST['post_data'])) {
            parse_str($_POST['post_data'], $post_data_array);
            if (!empty($post_data_array['billing_email'])) {
                $user_email = strtolower(trim(sanitize_email($post_data_array['billing_email'])));
            }
        }

        // 2. Check DIU Student Email Condition (diu.edu.bd or daffodilvarsity.edu.bd)
        $is_diu_student = false;
        if (!empty($user_email)) {
            if (strpos($user_email, 'diu.edu.bd') !== false || strpos($user_email, 'daffodilvarsity.edu.bd') !== false) {
                $is_diu_student = true;
            }
        }

        // Apply DIU Student Discount
        if ($is_diu_student) {
            $diu_pct = !empty($options['diu_discount_pct']) ? intval($options['diu_discount_pct']) : 25;
            $diu_discount_amount = round(($cart_subtotal * $diu_pct) / 100);
            
            // Add negative fee in WooCommerce
            $cart->add_fee(
                sprintf(__('🎓 DIU Student 25%% Discount', 'flagship-engine')),
                -$diu_discount_amount,
                false
            );
        }

        // 3. Check Payment Gateway (woo_bkash, woo_nagad vs cod)
        $chosen_payment_method = '';
        if (WC()->session) {
            $chosen_payment_method = WC()->session->get('chosen_payment_method');
        }
        if (empty($chosen_payment_method) && !empty($_POST['payment_method'])) {
            $chosen_payment_method = sanitize_text_field($_POST['payment_method']);
        }
        if (empty($chosen_payment_method) && !empty($_POST['post_data'])) {
            parse_str($_POST['post_data'], $post_data_array);
            if (!empty($post_data_array['payment_method'])) {
                $chosen_payment_method = sanitize_text_field($post_data_array['payment_method']);
            }
        }

        $keywords_str = !empty($options['digital_keywords']) ? $options['digital_keywords'] : 'woo_bkash, woo_nagad, bkash, nagad, rocket';
        $keywords = array_map('trim', explode(',', strtolower($keywords_str)));

        $is_digital_payment = false;
        $chosen_payment_lower = strtolower($chosen_payment_method);

        foreach ($keywords as $kw) {
            if (!empty($kw) && strpos($chosen_payment_lower, $kw) !== false) {
                $is_digital_payment = true;
                break;
            }
        }

        // Apply 10% Digital Payment Discount if bKash/Nagad selected
        if ($is_digital_payment) {
            $digital_pct = !empty($options['digital_discount_pct']) ? intval($options['digital_discount_pct']) : 10;
            $digital_discount_amount = round(($cart_subtotal * $digital_pct) / 100);

            $cart->add_fee(
                sprintf(__('💳 bKash/Nagad 10%% Payment Bonus', 'flagship-engine')),
                -$digital_discount_amount,
                false
            );
        }
    }

    /**
     * Display informative banner on Checkout
     */
    public function display_checkout_notices() {
        if (!is_checkout()) return;

        $user_email = '';
        if (WC()->session) {
            $user_email = WC()->session->get('flagship_billing_email');
        }
        if (empty($user_email) && is_user_logged_in()) {
            $current_user = wp_get_current_user();
            $user_email = strtolower($current_user->user_email);
        }

        $is_diu = (!empty($user_email) && (strpos($user_email, 'diu.edu.bd') !== false || strpos($user_email, 'daffodilvarsity.edu.bd') !== false));

        if ($is_diu) {
            echo '<div class="woocommerce-message" style="background:#f0fdf4; border-color:#22c55e; color:#15803d; border-radius:8px; padding:12px 16px; margin-bottom:20px;">
                🎉 <strong>DIU Student Verified:</strong> Special 25% Campus Privilege Discount has been applied to your order!
            </div>';
        } else {
            echo '<div class="woocommerce-info" style="background:#f0f9ff; border-color:#0284c7; color:#0369a1; border-radius:8px; padding:12px 16px; margin-bottom:20px;">
                💡 <strong>Exclusive Perks:</strong> Type your <strong>@diu.edu.bd</strong> email in Billing Details to instantly get 25% OFF! Also choose <strong>bKash or Nagad</strong> for an extra 10%!
            </div>';
        }
    }

    /**
     * Real-time JavaScript: Instantly recalculates WooCommerce checkout as user types email or switches payment
     */
    public function checkout_ajax_refresh_script() {
        if (!is_checkout()) return;
        ?>
        <script type="text/javascript">
            jQuery(function($){
                console.log("⚡ FlagShip Feature-Flag Engine v2.0 Active on Checkout");
                var emailTimer = null;

                // 1. Instant update when customer types in billing email
                $(document.body).on('input keyup paste', '#billing_email', function(){
                    clearTimeout(emailTimer);
                    var emailVal = $(this).val();
                    
                    if (emailVal && emailVal.indexOf('@') !== -1) {
                        emailTimer = setTimeout(function(){
                            $('body').trigger('update_checkout');
                        }, 400); // 400ms debounce
                    }
                });

                // 2. Trigger immediately on field blur/change
                $(document.body).on('blur change', '#billing_email', function(){
                    $('body').trigger('update_checkout');
                });

                // 3. Instant update when payment gateway radio button changes (e.g. COD -> bKash)
                $(document.body).on('change', 'input[name="payment_method"]', function(){
                    $('body').trigger('update_checkout');
                });
            });
        </script>
        <?php
    }
}

// Initialize the plugin
add_action('plugins_loaded', array('FlagShip_Engine_Plugin', 'get_instance'));
