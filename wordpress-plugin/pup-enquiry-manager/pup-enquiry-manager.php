<?php
/**
 * Plugin Name: PUP Exports Enquiry Manager
 * Description: Captures Contact Us and Bespoke Enquiry submissions from the Next.js frontend via REST API and displays them in a dedicated Enquiries admin page.
 * Version: 1.0.0
 * Author: PUP Exports Pvt Ltd
 */

if (!defined('ABSPATH')) {
    exit;
}

class PUP_Enquiry_Manager {
    const POST_TYPE = 'pup_enquiry';
    const OPTION_EMAIL = 'pup_enquiry_notify_email';
    const OPTION_SECRET = 'pup_enquiry_api_secret';

    /**
     * Add one or more recipient email addresses here to receive all form
     * notifications directly from code (works with WP Mail SMTP).
     * When non-empty, these recipients are used instead of the Settings email.
     */
    const NOTIFICATION_EMAILS = [
        'enquires.wrnxt@gmail.com',
    ];

    public function __construct() {
        add_action('init', [$this, 'register_post_type']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);
        add_action('add_meta_boxes', [$this, 'add_meta_boxes']);
        add_action('save_post_' . self::POST_TYPE, [$this, 'save_meta_box']);
        add_filter('manage_' . self::POST_TYPE . '_posts_columns', [$this, 'set_columns']);
        add_action('manage_' . self::POST_TYPE . '_posts_custom_column', [$this, 'render_column'], 10, 2);
        add_action('admin_menu', [$this, 'add_settings_page']);
        add_filter('woocommerce_email_enabled_customer_new_account', [$this, 'maybe_skip_wc_new_account_email'], 10, 2);
    }

    public function maybe_skip_wc_new_account_email($enabled, $user) {
        if (!empty($_SERVER['HTTP_X_PUP_SKIP_WC_EMAIL']) && $_SERVER['HTTP_X_PUP_SKIP_WC_EMAIL'] === '1') {
            return false;
        }
        return $enabled;
    }

    public function register_post_type() {
        register_post_type(self::POST_TYPE, [
            'labels' => [
                'name' => 'Enquiries',
                'singular_name' => 'Enquiry',
                'menu_name' => 'Enquiries',
                'all_items' => 'All Enquiries',
                'view_item' => 'View Enquiry',
                'edit_item' => 'Enquiry Details',
                'search_items' => 'Search Enquiries',
                'not_found' => 'No enquiries found.',
            ],
            'public' => false,
            'show_ui' => true,
            'show_in_menu' => true,
            'menu_position' => 25,
            'menu_icon' => 'dashicons-email-alt',
            'supports' => ['title'],
            'capability_type' => 'post',
            'capabilities' => [
                'create_posts' => 'do_not_allow',
            ],
            'map_meta_cap' => true,
        ]);
    }

    public function register_rest_routes() {
        register_rest_route('pup-enquiries/v1', '/submit', [
            'methods' => 'POST',
            'callback' => [$this, 'handle_submit'],
            'permission_callback' => [$this, 'verify_request'],
        ]);

        register_rest_route('pup-enquiries/v1', '/welcome-email', [
            'methods' => 'POST',
            'callback' => [$this, 'handle_welcome_email'],
            'permission_callback' => [$this, 'verify_request'],
        ]);
    }

    public function handle_welcome_email($request) {
        $params = $request->get_json_params();
        $email = sanitize_email($params['email'] ?? '');
        $subject = sanitize_text_field($params['subject'] ?? 'Your PUP Exports Pvt Ltd account has been created!');
        $html = (string) ($params['html'] ?? '');

        if (empty($email) || !is_email($email) || empty($html)) {
            return new WP_Error('invalid_payload', 'Valid email and html body are required.', ['status' => 422]);
        }

        $headers = [
            'Content-Type: text/html; charset=UTF-8',
            'From: PUP Exports Pvt Ltd <' . get_option('admin_email') . '>',
        ];

        $sent = wp_mail($email, $subject, $html, $headers);
        if (!$sent) {
            return new WP_Error('mail_failed', 'Unable to send welcome email via wp_mail.', ['status' => 500]);
        }

        return rest_ensure_response([
            'success' => true,
            'message' => 'Welcome email sent.',
        ]);
    }

    public function verify_request($request) {
        $saved_secret = get_option(self::OPTION_SECRET, '');
        if (!empty($saved_secret)) {
            $header_secret = $request->get_header('x-pup-enquiry-secret');
            if (!hash_equals($saved_secret, (string) $header_secret)) {
                return new WP_Error('unauthorized', 'Invalid enquiry API secret.', ['status' => 401]);
            }
        }
        return true;
    }

    public function handle_submit($request) {
        $params = $request->get_json_params();
        if (!is_array($params)) {
            return new WP_Error('invalid_payload', 'Invalid JSON payload.', ['status' => 400]);
        }

        $form_type = sanitize_text_field($params['form_type'] ?? 'contact');
        $name = sanitize_text_field($params['name'] ?? '');
        $email = sanitize_email($params['email'] ?? '');

        if (empty($name) || empty($email) || !is_email($email)) {
            return new WP_Error('missing_fields', 'Valid name and email are required.', ['status' => 422]);
        }

        $company = sanitize_text_field($params['company'] ?? '');
        $phone = sanitize_text_field($params['phone'] ?? '');
        $subject_or_product = $form_type === 'bespoke'
            ? sanitize_text_field($params['required_product'] ?? 'Bespoke Enquiry')
            : sanitize_text_field($params['subject'] ?? 'Contact Enquiry');

        $title = sprintf(
            '[%s] %s — %s',
            $form_type === 'bespoke' ? 'Bespoke' : 'Contact',
            $name,
            $subject_or_product ?: $email
        );

        $post_id = wp_insert_post([
            'post_type' => self::POST_TYPE,
            'post_title' => $title,
            'post_status' => 'publish',
        ]);

        if (is_wp_error($post_id)) {
            return new WP_Error('save_failed', 'Could not save enquiry.', ['status' => 500]);
        }

        $meta_fields = [
            '_pup_form_type' => $form_type,
            '_pup_status' => 'new',
            '_pup_name' => $name,
            '_pup_company' => $company,
            '_pup_email' => $email,
            '_pup_phone' => $phone,
            '_pup_subject' => sanitize_text_field($params['subject'] ?? ''),
            '_pup_message' => sanitize_textarea_field($params['message'] ?? ''),
            '_pup_required_product' => sanitize_text_field($params['required_product'] ?? ''),
            '_pup_dimensions' => sanitize_text_field($params['dimensions'] ?? ''),
            '_pup_colour' => sanitize_text_field($params['colour'] ?? ''),
            '_pup_material_type' => sanitize_text_field($params['material_type'] ?? ''),
            '_pup_branding' => sanitize_text_field($params['branding'] ?? ''),
            '_pup_quantity' => sanitize_text_field($params['quantity'] ?? ''),
            '_pup_additional_branding' => sanitize_textarea_field($params['additional_branding'] ?? ''),
            '_pup_required_date' => sanitize_text_field($params['required_date'] ?? ''),
            '_pup_pincode' => sanitize_text_field($params['pincode'] ?? ''),
            '_pup_source_url' => esc_url_raw($params['source_url'] ?? ''),
        ];

        foreach ($meta_fields as $key => $value) {
            update_post_meta($post_id, $key, $value);
        }

        $this->send_notification_email($post_id, $title, $meta_fields);

        return rest_ensure_response([
            'success' => true,
            'id' => $post_id,
            'message' => 'Enquiry submitted successfully.',
        ]);
    }

    private function get_notification_recipients() {
        $raw = self::NOTIFICATION_EMAILS;

        if (empty($raw)) {
            $setting = get_option(self::OPTION_EMAIL, '');
            if (empty($setting)) {
                $setting = get_option('admin_email');
            }
            $raw = array_map('trim', explode(',', (string) $setting));
        }

        $recipients = [];
        foreach ($raw as $email) {
            $clean = sanitize_email($email);
            if (!empty($clean) && is_email($clean)) {
                $recipients[] = $clean;
            }
        }

        return array_values(array_unique($recipients));
    }

    private function send_notification_email($post_id, $title, $meta) {
        $recipients = $this->get_notification_recipients();
        if (empty($recipients)) {
            return;
        }

        $lines = ["New Enquiry (#{$post_id})", str_repeat('-', 40)];
        foreach ($meta as $key => $value) {
            if ($value === '') {
                continue;
            }
            $label = ucwords(str_replace(['_pup_', '_'], ['', ' '], $key));
            $lines[] = "{$label}: {$value}";
        }
        $lines[] = '';
        $lines[] = 'View in WordPress: ' . admin_url("post.php?post={$post_id}&action=edit");

        wp_mail($recipients, $title, implode("\n", $lines), [
            'Reply-To: ' . $meta['_pup_name'] . ' <' . $meta['_pup_email'] . '>',
        ]);
    }

    public function set_columns($columns) {
        return [
            'cb' => $columns['cb'],
            'title' => 'Enquiry',
            'form_type' => 'Form Type',
            'company' => 'Company',
            'email' => 'Email',
            'phone' => 'Phone',
            'enquiry_status' => 'Status',
            'date' => 'Date',
        ];
    }

    public function render_column($column, $post_id) {
        switch ($column) {
            case 'form_type':
                $type = get_post_meta($post_id, '_pup_form_type', true);
                echo esc_html($type === 'bespoke' ? 'Bespoke Enquiry' : 'Contact Us');
                break;
            case 'company':
                echo esc_html(get_post_meta($post_id, '_pup_company', true) ?: '—');
                break;
            case 'email':
                $email = get_post_meta($post_id, '_pup_email', true);
                echo $email ? '<a href="mailto:' . esc_attr($email) . '">' . esc_html($email) . '</a>' : '—';
                break;
            case 'phone':
                echo esc_html(get_post_meta($post_id, '_pup_phone', true) ?: '—');
                break;
            case 'enquiry_status':
                $status = get_post_meta($post_id, '_pup_status', true) ?: 'new';
                echo '<span style="display:inline-block;padding:2px 8px;border-radius:4px;background:#f0f0f1;font-weight:600;text-transform:capitalize;">' . esc_html($status) . '</span>';
                break;
        }
    }

    public function add_meta_boxes() {
        add_meta_box(
            'pup_enquiry_details',
            'Enquiry Submission Details',
            [$this, 'render_meta_box'],
            self::POST_TYPE,
            'normal',
            'high'
        );
    }

    public function render_meta_box($post) {
        wp_nonce_field('pup_enquiry_status_save', 'pup_enquiry_nonce');
        $status = get_post_meta($post->ID, '_pup_status', true) ?: 'new';
        $fields = [
            'Form Type' => get_post_meta($post->ID, '_pup_form_type', true) === 'bespoke' ? 'Bespoke Enquiry' : 'Contact Us',
            'Name' => get_post_meta($post->ID, '_pup_name', true),
            'Company' => get_post_meta($post->ID, '_pup_company', true),
            'Email' => get_post_meta($post->ID, '_pup_email', true),
            'Phone' => get_post_meta($post->ID, '_pup_phone', true),
            'Subject' => get_post_meta($post->ID, '_pup_subject', true),
            'Message' => get_post_meta($post->ID, '_pup_message', true),
            'Required Product' => get_post_meta($post->ID, '_pup_required_product', true),
            'Dimensions' => get_post_meta($post->ID, '_pup_dimensions', true),
            'Colour' => get_post_meta($post->ID, '_pup_colour', true),
            'Material Type' => get_post_meta($post->ID, '_pup_material_type', true),
            'Branding' => get_post_meta($post->ID, '_pup_branding', true),
            'Quantity' => get_post_meta($post->ID, '_pup_quantity', true),
            'Additional Branding' => get_post_meta($post->ID, '_pup_additional_branding', true),
            'Required Date' => get_post_meta($post->ID, '_pup_required_date', true),
            'Delivery Pincode' => get_post_meta($post->ID, '_pup_pincode', true),
        ];

        echo '<p><label for="pup_status"><strong>Enquiry Status:</strong></label> ';
        echo '<select id="pup_status" name="pup_status">';
        foreach (['new' => 'New', 'in_progress' => 'In Progress', 'quoted' => 'Quoted', 'closed' => 'Closed'] as $key => $label) {
            printf('<option value="%s"%s>%s</option>', esc_attr($key), selected($status, $key, false), esc_html($label));
        }
        echo '</select></p>';

        echo '<table class="widefat striped" style="margin-top:12px;"><tbody>';
        foreach ($fields as $label => $value) {
            if ($value === '' || $value === false) {
                continue;
            }
            echo '<tr><th style="width:200px;">' . esc_html($label) . '</th><td>' . nl2br(esc_html($value)) . '</td></tr>';
        }
        echo '</tbody></table>';
    }

    public function save_meta_box($post_id) {
        if (!isset($_POST['pup_enquiry_nonce']) || !wp_verify_nonce($_POST['pup_enquiry_nonce'], 'pup_enquiry_status_save')) {
            return;
        }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
            return;
        }
        if (isset($_POST['pup_status'])) {
            update_post_meta($post_id, '_pup_status', sanitize_text_field($_POST['pup_status']));
        }
    }

    public function add_settings_page() {
        add_submenu_page(
            'edit.php?post_type=' . self::POST_TYPE,
            'Enquiry Settings',
            'Settings',
            'manage_options',
            'pup-enquiry-settings',
            [$this, 'render_settings_page']
        );
    }

    public function render_settings_page() {
        if (isset($_POST['pup_save_settings']) && check_admin_referer('pup_enquiry_settings_save')) {
            $raw_emails = array_map('trim', explode(',', (string) ($_POST['notify_email'] ?? '')));
            $valid_emails = array_values(array_filter(array_map('sanitize_email', $raw_emails), 'is_email'));
            update_option(self::OPTION_EMAIL, implode(', ', $valid_emails));
            update_option(self::OPTION_SECRET, sanitize_text_field($_POST['api_secret'] ?? ''));
            echo '<div class="updated"><p>Settings saved.</p></div>';
        }

        $email = get_option(self::OPTION_EMAIL, get_option('admin_email'));
        $secret = get_option(self::OPTION_SECRET, '');
        $endpoint = rest_url('pup-enquiries/v1/submit');
        ?>
        <div class="wrap">
            <h1>PUP Exports Enquiry Settings</h1>
            <p><strong>REST API Endpoint:</strong> <code><?php echo esc_html($endpoint); ?></code></p>
            <?php if (!empty(self::NOTIFICATION_EMAILS)) : ?>
                <div class="notice notice-info inline">
                    <p><strong>Active Code Recipients (<code>NOTIFICATION_EMAILS</code>):</strong> <?php echo esc_html(implode(', ', self::NOTIFICATION_EMAILS)); ?></p>
                </div>
            <?php endif; ?>
            <form method="post">
                <?php wp_nonce_field('pup_enquiry_settings_save'); ?>
                <table class="form-table">
                    <tr>
                        <th><label for="notify_email">Notification Emails (comma-separated)</label></th>
                        <td><input id="notify_email" name="notify_email" type="text" class="regular-text" value="<?php echo esc_attr($email); ?>" placeholder="sales@example.com, team@example.com" /></td>
                    </tr>
                    <tr>
                        <th><label for="api_secret">Optional API Secret (<code>X-PUP-Enquiry-Secret</code>)</label></th>
                        <td><input id="api_secret" name="api_secret" type="text" class="regular-text" value="<?php echo esc_attr($secret); ?>" placeholder="Leave blank or match WP_ENQUIRY_SECRET in Next.js" /></td>
                    </tr>
                </table>
                <p><button type="submit" name="pup_save_settings" class="button button-primary">Save Settings</button></p>
            </form>
        </div>
        <?php
    }
}

new PUP_Enquiry_Manager();
