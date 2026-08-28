<?php
/**
 * Header.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'ttp-body' ); ?>>
<?php wp_body_open(); ?>
<div class="ttp-noise" aria-hidden="true"></div>
<header class="ttp-nav" id="ttp-nav">
	<div class="ttp-nav-inner">
		<?php if ( has_custom_logo() ) : ?>
			<span class="ttp-logo" style="text-decoration:none"><?php the_custom_logo(); ?></span>
		<?php else : ?>
			<a class="ttp-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>">
				<span class="ttp-logo-mark">TTP</span>
				<span class="ttp-logo-text">Trirara<small>Tunggal Putra</small></span>
			</a>
		<?php endif; ?>
		<nav class="ttp-nav-links" aria-label="Navigasi utama">
			<a href="#layanan">Layanan</a>
			<a href="#armada">Armada</a>
			<a href="#pengalaman">Pengalaman</a>
			<a href="#kontak">Kontak</a>
			<a class="ttp-btn" href="<?php echo esc_url( ttp_wa_link() ); ?>" target="_blank" rel="noopener noreferrer">
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
				Hubungi Kami
			</a>
		</nav>
		<button class="ttp-burger" id="ttp-burger" aria-label="Buka menu">
			<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
		</button>
	</div>
	<div class="ttp-mobile-menu" id="ttp-mobile-menu">
		<a href="#layanan">Layanan</a>
		<a href="#armada">Armada</a>
		<a href="#pengalaman">Pengalaman</a>
		<a href="#kontak">Kontak</a>
		<a class="ttp-btn" style="justify-content:center;margin-top:12px" href="<?php echo esc_url( ttp_wa_link() ); ?>" target="_blank" rel="noopener noreferrer">Hubungi Kami</a>
	</div>
</header>
