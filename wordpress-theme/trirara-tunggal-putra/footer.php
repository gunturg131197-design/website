<?php
/**
 * Footer.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<footer class="ttp-footer">
	<div class="ttp-container">
		<div class="ttp-footer-grid">
			<div>
				<?php if ( has_custom_logo() ) : ?>
					<span class="ttp-logo" style="text-decoration:none"><?php the_custom_logo(); ?></span>
				<?php else : ?>
					<a class="ttp-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>">
						<span class="ttp-logo-mark">TTP</span>
						<span class="ttp-logo-text">Trirara <span style="color:#71717a">Tunggal Putra</span></span>
					</a>
				<?php endif; ?>
				<p class="about">Mitra terpercaya penyedia solusi alat berat untuk industri tambang dan konstruksi di seluruh Indonesia.</p>
			</div>
			<div>
				<h4>Navigasi</h4>
				<a class="flink" href="#layanan">Layanan</a>
				<a class="flink" href="#armada">Armada</a>
				<a class="flink" href="#pengalaman">Pengalaman</a>
				<a class="flink" href="#kontak">Kontak</a>
			</div>
			<div>
				<h4>Layanan</h4>
				<ul>
					<li>Sewa Alat Berat</li>
					<li>Logistik Pengiriman Alat Berat</li>
					<li>Pengadaan Alat Berat</li>
					<li>Operator &amp; Maintenance</li>
				</ul>
			</div>
		</div>
	</div>
	<div class="ttp-footer-copy">
		<div class="ttp-container">&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> PT. Trirara Tunggal Putra — Hak Cipta Dilindungi</div>
	</div>
</footer>

<a class="ttp-wa-float" href="<?php echo esc_url( ttp_wa_link() ); ?>" target="_blank" rel="noopener noreferrer" aria-label="Hubungi via WhatsApp">
	<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
</a>

<?php wp_footer(); ?>
</body>
</html>
