<?php
/**
 * Trirara Tunggal Putra theme functions.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'TTP_WA_NUMBER', '6281243920403' );
define( 'TTP_WA_TEXT', 'Halo PT. Trirara Tunggal Putra, saya ingin menanyakan layanan sewa alat berat.' );
define( 'TTP_NOTIFY_EMAIL', 'gunturg1311@gmail.com' );

function ttp_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 120,
			'width'       => 320,
			'flex-height' => true,
			'flex-width'  => true,
		)
	);
	register_nav_menus( array( 'primary' => __( 'Menu Utama', 'trirara-tunggal-putra' ) ) );
}
add_action( 'after_setup_theme', 'ttp_setup' );

function ttp_assets() {
	wp_enqueue_style(
		'ttp-fonts',
		'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700;800;900&family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap',
		array(),
		null
	);
	wp_enqueue_style( 'ttp-style', get_stylesheet_uri(), array( 'ttp-fonts' ), '1.0.0' );
	wp_enqueue_script( 'ttp-main', get_template_directory_uri() . '/js/main.js', array(), '1.0.0', true );
	wp_localize_script(
		'ttp-main',
		'TTP',
		array(
			'ajax_url' => admin_url( 'admin-ajax.php' ),
			'nonce'    => wp_create_nonce( 'ttp_quote_nonce' ),
		)
	);
}
add_action( 'wp_enqueue_scripts', 'ttp_assets' );

function ttp_wa_link() {
	return 'https://wa.me/' . TTP_WA_NUMBER . '?text=' . rawurlencode( TTP_WA_TEXT );
}

/**
 * Custom post type untuk menyimpan permintaan penawaran (terlihat di wp-admin).
 */
function ttp_register_quote_cpt() {
	register_post_type(
		'ttp_quote',
		array(
			'labels'       => array(
				'name'          => __( 'Permintaan Penawaran', 'trirara-tunggal-putra' ),
				'singular_name' => __( 'Penawaran', 'trirara-tunggal-putra' ),
			),
			'public'       => false,
			'show_ui'      => true,
			'show_in_menu' => true,
			'menu_icon'    => 'dashicons-email-alt',
			'supports'     => array( 'title' ),
			'capability_type' => 'post',
		)
	);
}
add_action( 'init', 'ttp_register_quote_cpt' );

/**
 * AJAX handler formulir penawaran: simpan + kirim email.
 */
function ttp_handle_quote() {
	check_ajax_referer( 'ttp_quote_nonce', 'nonce' );

	$nama       = isset( $_POST['nama'] ) ? sanitize_text_field( wp_unslash( $_POST['nama'] ) ) : '';
	$perusahaan = isset( $_POST['perusahaan'] ) ? sanitize_text_field( wp_unslash( $_POST['perusahaan'] ) ) : '';
	$telepon    = isset( $_POST['telepon'] ) ? sanitize_text_field( wp_unslash( $_POST['telepon'] ) ) : '';
	$email      = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
	$layanan    = isset( $_POST['layanan'] ) ? sanitize_text_field( wp_unslash( $_POST['layanan'] ) ) : '';
	$pesan      = isset( $_POST['pesan'] ) ? sanitize_textarea_field( wp_unslash( $_POST['pesan'] ) ) : '';

	if ( '' === $nama || '' === $telepon || '' === $pesan ) {
		wp_send_json_error( array( 'message' => 'Mohon lengkapi nama, telepon, dan pesan.' ), 422 );
	}

	$post_id = wp_insert_post(
		array(
			'post_type'   => 'ttp_quote',
			'post_status' => 'private',
			'post_title'  => sprintf( '%s — %s (%s)', $layanan, $nama, current_time( 'd M Y H:i' ) ),
			'meta_input'  => array(
				'nama'       => $nama,
				'perusahaan' => $perusahaan,
				'telepon'    => $telepon,
				'email'      => $email,
				'layanan'    => $layanan,
				'pesan'      => $pesan,
			),
		)
	);

	$body = sprintf(
		"Permintaan penawaran baru dari website:\n\nNama: %s\nPerusahaan: %s\nTelepon: %s\nEmail: %s\nLayanan: %s\n\nPesan:\n%s\n",
		$nama,
		$perusahaan ? $perusahaan : '-',
		$telepon,
		$email ? $email : '-',
		$layanan,
		$pesan
	);

	wp_mail(
		TTP_NOTIFY_EMAIL,
		sprintf( 'Penawaran Baru: %s — %s', $layanan, $nama ),
		$body
	);

	wp_send_json_success(
		array(
			'message' => 'Permintaan penawaran terkirim. Tim kami akan segera menghubungi Anda.',
			'id'      => $post_id,
		)
	);
}
add_action( 'wp_ajax_ttp_quote', 'ttp_handle_quote' );
add_action( 'wp_ajax_nopriv_ttp_quote', 'ttp_handle_quote' );

/**
 * Tampilkan data penawaran di layar edit wp-admin.
 */
function ttp_quote_meta_box() {
	add_meta_box( 'ttp_quote_detail', 'Detail Permintaan', 'ttp_quote_meta_box_html', 'ttp_quote', 'normal', 'high' );
}
add_action( 'add_meta_boxes', 'ttp_quote_meta_box' );

function ttp_quote_meta_box_html( $post ) {
	$fields = array(
		'nama'       => 'Nama',
		'perusahaan' => 'Perusahaan',
		'telepon'    => 'Telepon',
		'email'      => 'Email',
		'layanan'    => 'Layanan',
		'pesan'      => 'Pesan',
	);
	echo '<table style="width:100%;border-collapse:collapse">';
	foreach ( $fields as $key => $label ) {
		$value = get_post_meta( $post->ID, $key, true );
		printf(
			'<tr><td style="padding:8px;border:1px solid #ddd;width:140px"><strong>%s</strong></td><td style="padding:8px;border:1px solid #ddd">%s</td></tr>',
			esc_html( $label ),
			nl2br( esc_html( $value ? $value : '-' ) )
		);
	}
	echo '</table>';
}
