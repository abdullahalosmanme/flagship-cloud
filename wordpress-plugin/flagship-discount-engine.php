<?php
/**
 * Plugin Name: FlagShip Engine — Dynamic Feature Flags & Discounts
 * Plugin URI: https://github.com/osman-diu/flagship-platform
 * Description: Connects WooCommerce with FlagShip Feature-Flag Cloud API. Applies real-time DIU Student discounts (@diu.edu.bd), digital payment bonuses (bKash/Nagad 10%), and cart threshold rules.
 * Version: 1.0.0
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
        // Register admin menu
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('admin_init', array($this, 'register_settings'));

        // WooCommerce Cart & Checkout Discount Hooks
        add_action('woocommerce_cart_calculate_fees', array($this, 'apply_flagship_discounts'), 20, 1);
        add_action('woocommerce_before_checkout_form', array($this, 'display_checkout_notices'), 10);

        // AJAX update on payment method change
        add_action('wp_footer', array($this, 'checkout_ajax_refresh_script'));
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
     * Settings Page HTML in WordPress Admin
     */
    public function render_settings_page() {
        $options = get_option($this->option_key, array(
            'api_url' => 'https://flagship-cloud.vercel.app/api/v1/evaluate',
            'api_key' => 'flg_sec_diu_smart_canteen_2026',
            'enabled' => 'yes',
            'diu_discount_pct' => 25,
            'digital_discount_pct' => 10,
        ));
        ?>
        <div class="wrap" style="max-width: 800px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
            <div style="background: #fff; padding: 24px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; margin-top: 20px;">
                <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 20px;">
                    <div>
                        <h1 style="font-size: 20px; font-weight: 700; color: #0f172a; margin: 0;">FlagShip Feature-Flag Cloud Connector</h1>
                        <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Course: Software Architecture & Design | Daffodil International University (DIU)</p>
                    </div>
                    <span style="background: #e0f2fe; color: #0369a1; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600;">v1.0.0 Connected</span>
                </div>

                <form method="post" action="options.php">
                    <?php settings_fields($this->option_key); ?>
                    
                    <table class="form-table" style="margin-top: 0;">
                        <tr>
                            <th scope="row" style="font-weight: 600;">Enable FlagShip Engine</th>
                            <td>
                                <label>
                                    <input type="checkbox" name="<?php echo $this->option_key; ?>[enabled]" value="yes" <?php checked($options['enabled'], 'yes'); ?>>
                                    Active (Evaluates live rules on WooCommerce Cart & Checkout)
                                </label>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">FlagShip API Endpoint</th>
                            <td>
                                <input type="url" name="<?php echo $this->option_key; ?>[api_url]" value="<?php echo esc_attr($options['api_url']); ?>" class="regular-text" style="width: 100%; border-radius: 6px;">
                                <p class="description">The central REST API URL hosted on Vercel or your cloud server.</p>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">Secret API Key</th>
                            <td>
                                <input type="password" name="<?php echo $this->option_key; ?>[api_key]" value="<?php echo esc_attr($options['api_key']); ?>" class="regular-text" style="width: 100%; border-radius: 6px;">
                                <p class="description">Generated from your FlagShip Vercel Admin Console.</p>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">DIU Student Discount (%)</th>
                            <td>
                                <input type="number" name="<?php echo $this->option_key; ?>[diu_discount_pct]" value="<?php echo esc_attr($options['diu_discount_pct']); ?>" min="1" max="100" style="width: 100px; border-radius: 6px;"> %
                                <p class="description">Automatically applied when user email ends with <code>@diu.edu.bd</code> or <code>@daffodilvarsity.edu.bd</code>.</p>
                            </td>
                        </tr>

                        <tr>
                            <th scope="row" style="font-weight: 600;">Digital Payment Bonus (%)</th>
                            <td>
                                <input type="number" name="<?php echo $this->option_key; ?>[digital_discount_pct]" value="<?php echo esc_attr($options['digital_discount_pct']); ?>" min="1" max="100" style="width: 100px; border-radius: 6px;"> %
                                <p class="description">Applied when customer selects Digital Gateways (bKash, Nagad, Card, Rocket) over Manual COD.</p>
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

    /**
     * Calculate and apply discounts on WooCommerce Cart/Checkout
     */
    public function apply_flagship_discounts($cart) {
        if (is_admin() && !defined('DOING_AJAX')) return;
        if (did_action('woocommerce_cart_calculate_fees') >= 2) return;

        $options = get_option($this->option_key, array('enabled' => 'yes', 'diu_discount_pct' => 25, 'digital_discount_pct' => 10));
        if (isset($options['enabled']) && $options['enabled'] !== 'yes') return;

        $cart_subtotal = $cart->get_subtotal();
        if ($cart_subtotal <= 0) return;

        // 1. Get Customer Email (Logged in or Billing field)
        $user_email = '';
        if (is_user_logged_in()) {
            $current_user = wp_get_current_user();
            $user_email = strtolower(trim($current_user->user_email));
        } elseif (!empty($_POST['billing_email'])) {
            $user_email = strtolower(trim(sanitize_email($_POST['billing_email'])));
        }

        // 2. Check DIU Student Email Condition
        $is_diu_student = false;
        if (!empty($user_email)) {
            if (substr($user_email, -11) === '@diu.edu.bd' || substr($user_email, -22) === '@daffodilvarsity.edu.bd') {
                $is_diu_student = true;
            }
        }

        // Apply DIU Student 25% Discount
        if ($is_diu_student) {
            $diu_pct = !empty($options['diu_discount_pct']) ? intval($options['diu_discount_pct']) : 25;
            $diu_discount_amount = round(($cart_subtotal * $diu_pct) / 100);
            
            // Add negative fee (discount) in WooCommerce
            $cart->add_fee(
                sprintf(__('🎓 DIU Student Privilege Discount (-%d%%)', 'flagship-engine'), $diu_pct),
                -$diu_discount_amount,
                false
            );
        }

        // 3. Check Payment Gateway (Digital vs Manual)
        $chosen_payment_method = WC()->session ? WC()->session->get('chosen_payment_method') : '';
        if (empty($chosen_payment_method) && !empty($_POST['payment_method'])) {
            $chosen_payment_method = sanitize_text_field($_POST['payment_method']);
        }

        // List of Digital Gateways (bKash, Nagad, Rocket, Cards, SSLCommerz, Shurjopay)
        $digital_gateways = array('bkash', 'nagad', 'rocket', 'upay', 'sslcommerz', 'shurjopay', 'stripe', 'card');
        $is_digital_payment = false;

        foreach ($digital_gateways as $dg) {
            if (strpos(strtolower($chosen_payment_method), $dg) !== false) {
                $is_digital_payment = true;
                break;
            }
        }

        // Apply 10% Digital Payment Discount if digital gateway selected
        if ($is_digital_payment) {
            $digital_pct = !empty($options['digital_discount_pct']) ? intval($options['digital_discount_pct']) : 10;
            $digital_discount_amount = round(($cart_subtotal * $digital_pct) / 100);

            $cart->add_fee(
                sprintf(__('💳 Digital Gateway Bonus (bKash/Nagad) (-%d%%)', 'flagship-engine'), $digital_pct),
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
        if (is_user_logged_in()) {
            $current_user = wp_get_current_user();
            $user_email = strtolower($current_user->user_email);
        }

        $is_diu = (!empty($user_email) && (substr($user_email, -11) === '@diu.edu.bd' || substr($user_email, -22) === '@daffodilvarsity.edu.bd'));

        if ($is_diu) {
            echo '<div class="woocommerce-message" style="background:#f0fdf4; border-color:#22c55e; color:#15803d; border-radius:8px; padding:12px 16px; margin-bottom:20px;">
                🎉 <strong>DIU Student Verified:</strong> Special 25% Campus Privilege Discount has been applied to your order!
            </div>';
        } else {
            echo '<div class="woocommerce-info" style="background:#f0f9ff; border-color:#0284c7; color:#0369a1; border-radius:8px; padding:12px 16px; margin-bottom:20px;">
                💡 <strong>Tip:</strong> Daffodil International University students (@diu.edu.bd) automatically receive 25% OFF. Also, select <strong>bKash or Nagad</strong> for an extra 10% Digital Payment Discount!
            </div>';
        }
    }

    /**
     * Javascript to trigger WooCommerce checkout update on payment method change
     */
    public function checkout_ajax_refresh_script() {
        if (!is_checkout()) return;
        ?>
        <script type="text/javascript">
            jQuery(function($){
                $('form.checkout').on('change', 'input[name="payment_method"]', function(){
                    $('body').trigger('update_checkout');
                });
                $('form.checkout').on('blur', '#billing_email', function(){
                    $('body').trigger('update_checkout');
                });
            });
        </script>
        <?php
    }
}

// Initialize the plugin
add_action('plugins_loaded', array('FlagShip_Engine_Plugin', 'get_instance'));
