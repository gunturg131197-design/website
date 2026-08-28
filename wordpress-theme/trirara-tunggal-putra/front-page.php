<?php
/**
 * Front page — landing page Trirara Tunggal Putra.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

$img_hero      = 'https://images.unsplash.com/photo-1781546441738-b85e43e733e3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxleGNhdmF0b3IlMjBtaW5pbmclMjBzaXRlfGVufDB8fHx8MTc4NzkxOTM0NXww&ixlib=rb-4.1.0&q=85&w=2000';
$img_excavator = 'https://images.unsplash.com/photo-1773391704146-25f5e9e5fae7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxleGNhdmF0b3IlMjBtaW5pbmclMjBzaXRlfGVufDB8fHx8MTc4NzkxOTM0NXww&ixlib=rb-4.1.0&q=85&w=1400';
$img_truck     = 'https://images.unsplash.com/photo-1622645636770-11fbf0611463?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwyfHxkdW1wJTIwdHJ1Y2slMjBtaW5pbmd8ZW58MHx8fHwxNzg3OTE5MzQ1fDA&ixlib=rb-4.1.0&q=85&w=1200';
$img_crane     = 'https://images.unsplash.com/photo-1673978481178-b4d72cfd2fb9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHw0fHxjcmFuZSUyMGNvbnN0cnVjdGlvbiUyMHNpdGV8ZW58MHx8fHwxNzg3OTE5MzQ1fDA&ixlib=rb-4.1.0&q=85&w=1200';
$img_mining    = 'https://images.unsplash.com/photo-1690897606066-0aa88b849203?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwzfHxtaW5pbmclMjBzaXRlJTIwc3Vuc2V0fGVufDB8fHx8MTc4NzkxOTM0NXww&ixlib=rb-4.1.0&q=85&w=1600';

$services = array(
	array(
		'no'    => '01',
		'title' => 'Sewa Alat Berat',
		'desc'  => 'Ekskavator, bulldozer, wheel loader, hingga crane — unit terawat dengan jam operasional fleksibel, harian hingga kontrak tahunan.',
		'tags'  => array( 'Ekskavator', 'Bulldozer', 'Crane', 'Loader' ),
		'span'  => 'ttp-span-7',
		'icon'  => '<path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
	),
	array(
		'no'    => '02',
		'title' => 'Logistik Pengiriman Alat Berat',
		'desc'  => 'Pengiriman unit lintas pulau dengan lowbed trailer, perizinan lengkap, dan pengawalan hingga titik proyek.',
		'tags'  => array( 'Lowbed Trailer', 'Lintas Pulau', 'Door to Site' ),
		'span'  => 'ttp-span-5',
		'icon'  => '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
	),
	array(
		'no'    => '03',
		'title' => 'Pengadaan Alat Berat',
		'desc'  => 'Pengadaan unit baru maupun bekas berkualitas dari brand ternama, termasuk negosiasi, inspeksi, dan serah terima.',
		'tags'  => array( 'Unit Baru & Bekas', 'Inspeksi', 'Serah Terima' ),
		'span'  => 'ttp-span-5',
		'icon'  => '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
	),
	array(
		'no'    => '04',
		'title' => 'Layanan Pendukung Lainnya',
		'desc'  => 'Operator bersertifikat SIO, mekanik standby di site, program perawatan preventif, dan suku cadang genuine.',
		'tags'  => array( 'Operator SIO', 'Maintenance', 'Sparepart' ),
		'span'  => 'ttp-span-7',
		'icon'  => '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
	),
);

$fleet = array(
	array( 'img' => $img_excavator, 'name' => 'Hydraulic Excavator', 'spec' => '20 – 45 Ton Class', 'span' => 'ttp-span-7', 'ratio' => 'ttp-ratio-wide' ),
	array( 'img' => $img_truck, 'name' => 'Articulated Dump Truck', 'spec' => '30 – 40 Ton Payload', 'span' => 'ttp-span-5', 'ratio' => 'ttp-ratio-tall' ),
	array( 'img' => $img_crane, 'name' => 'Crawler & Mobile Crane', 'spec' => '50 – 150 Ton Capacity', 'span' => 'ttp-span-5', 'ratio' => 'ttp-ratio-tall' ),
	array( 'img' => $img_mining, 'name' => 'Dukungan Site Tambang', 'spec' => 'Full Operational Support', 'span' => 'ttp-span-7', 'ratio' => 'ttp-ratio-wide' ),
);

$chapters = array(
	array( '01', 'Dipercaya Perusahaan Tambang Resmi', 'Kami telah menjadi mitra penyedia alat berat untuk operasional tambang berizin resmi (IUP/IUPK) di Kalimantan, Sulawesi, dan Papua — dari tambang batu bara hingga nikel.' ),
	array( '02', 'Rekam Jejak Tanpa Kompromi', 'Kepatuhan K3, dokumen unit lengkap, dan operator bersertifikat menjadikan setiap proyek berjalan aman, tepat waktu, dan sesuai standar site tambang.' ),
	array( '03', 'Kemitraan Jangka Panjang', 'Sebagian besar klien kami memperpanjang kontrak — karena kami hadir bukan sekadar sebagai vendor, melainkan bagian dari tim operasional mereka.' ),
);

$partners = array(
	array( 'PT Tambang Nusantara Minerals', 'Batu Bara — Kalimantan Timur' ),
	array( 'PT Borneo Coal Energy', 'Batu Bara — Kalimantan Selatan' ),
	array( 'PT Sulawesi Nikel Prima', 'Nikel — Sulawesi Tenggara' ),
	array( 'PT Papua Mineral Resources', 'Mineral — Papua' ),
);

$marquee_items = array( 'Trirara Tunggal Putra', 'Sewa Alat Berat', 'Logistik Alat Berat', 'Pengadaan Unit' );
?>

<main>
	<!-- HERO -->
	<section class="ttp-hero">
		<div class="ttp-hero-bg" style="background-image:url('<?php echo esc_url( $img_hero ); ?>')"></div>
		<div class="ttp-hero-overlay"></div>
		<div class="ttp-hero-fade"></div>
		<div class="ttp-hero-inner">
			<p class="ttp-overline">Trirara Tunggal Putra — Heavy Equipment Solutions</p>
			<h1>
				<span class="ttp-line-mask"><span>MEMBANGUN</span></span>
				<span class="ttp-line-mask"><span class="ttp-outline-orange ttp-indent">KEKUATAN.</span></span>
				<span class="ttp-line-mask"><span>MENGGERAKKAN</span></span>
				<span class="ttp-line-mask"><span class="ttp-outline-orange ttp-indent">INDUSTRI.</span></span>
			</h1>
			<div class="ttp-hero-bottom">
				<p class="ttp-hero-desc">Sewa alat berat, logistik pengiriman lintas pulau, dan pengadaan unit — satu mitra terpercaya untuk operasional tambang dan konstruksi skala besar di seluruh Indonesia.</p>
				<div class="ttp-hero-ctas">
					<a class="ttp-btn" href="#kontak">Minta Penawaran</a>
					<a class="ttp-btn ttp-btn-ghost" href="<?php echo esc_url( ttp_wa_link() ); ?>" target="_blank" rel="noopener noreferrer">WhatsApp</a>
				</div>
			</div>
			<div class="ttp-stats">
				<div class="ttp-stat"><b>120+</b><span>Unit Armada</span></div>
				<div class="ttp-stat"><b>15+</b><span>Proyek Tambang</span></div>
				<div class="ttp-stat"><b>24/7</b><span>Dukungan Operasional</span></div>
			</div>
		</div>
	</section>

	<!-- MARQUEE -->
	<div class="ttp-marquee" aria-hidden="true">
		<div class="ttp-marquee-track">
			<?php for ( $r = 0; $r < 2; $r++ ) : ?>
				<?php foreach ( $marquee_items as $i => $item ) : ?>
					<span class="ttp-marquee-item <?php echo $i % 2 === 0 ? 'ttp-outline' : 'ttp-solid-orange'; ?>">
						<?php echo esc_html( $item ); ?><span class="ttp-diamond"></span>
					</span>
				<?php endforeach; ?>
			<?php endfor; ?>
		</div>
	</div>

	<!-- SERVICES -->
	<section class="ttp-section" id="layanan">
		<div class="ttp-container">
			<div class="ttp-reveal">
				<p class="ttp-overline" style="animation:none">Layanan Kami</p>
				<h2 class="ttp-h2">Satu Mitra. <span class="ttp-outline">Semua Kebutuhan Alat Berat.</span></h2>
			</div>
			<div class="ttp-services">
				<?php foreach ( $services as $s ) : ?>
					<article class="ttp-service <?php echo esc_attr( $s['span'] ); ?> ttp-reveal">
						<div style="display:flex;justify-content:space-between;align-items:flex-start">
							<svg class="ico" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><?php echo $s['icon']; // phpcs:ignore ?></svg>
							<span class="num">/<?php echo esc_html( $s['no'] ); ?></span>
						</div>
						<div>
							<h3><?php echo esc_html( $s['title'] ); ?></h3>
							<p><?php echo esc_html( $s['desc'] ); ?></p>
							<div class="ttp-tags">
								<?php foreach ( $s['tags'] as $tag ) : ?>
									<span><?php echo esc_html( $tag ); ?></span>
								<?php endforeach; ?>
							</div>
						</div>
					</article>
				<?php endforeach; ?>
			</div>
		</div>
	</section>

	<!-- FLEET -->
	<section class="ttp-section tinted" id="armada">
		<div class="ttp-container">
			<div class="ttp-fleet-head ttp-reveal">
				<div>
					<p class="ttp-overline" style="animation:none">Armada Kami</p>
					<h2 class="ttp-h2">Mesin Besar. <span class="ttp-outline">Standar Tinggi.</span></h2>
				</div>
				<p>Setiap unit melewati inspeksi berkala dan perawatan preventif sebelum dikirim ke lokasi proyek Anda.</p>
			</div>
			<div class="ttp-fleet-grid">
				<?php foreach ( $fleet as $i => $f ) : ?>
					<figure class="ttp-fleet-card <?php echo esc_attr( $f['span'] . ' ' . $f['ratio'] ); ?> ttp-reveal">
						<img src="<?php echo esc_url( $f['img'] ); ?>" alt="<?php echo esc_attr( $f['name'] ); ?>" loading="lazy">
						<figcaption>
							<div>
								<em><?php echo esc_html( $f['spec'] ); ?></em>
								<h3><?php echo esc_html( $f['name'] ); ?></h3>
							</div>
							<span>0<?php echo (int) $i + 1; ?></span>
						</figcaption>
					</figure>
				<?php endforeach; ?>
			</div>
		</div>
	</section>

	<!-- EXPERIENCE -->
	<section class="ttp-section" id="pengalaman">
		<div class="ttp-container">
			<div class="ttp-reveal">
				<p class="ttp-overline" style="animation:none">Pengalaman &amp; Kemitraan</p>
				<h2 class="ttp-h2">Manifesto <span class="ttp-outline">Lapangan Kami</span></h2>
			</div>
			<div class="ttp-manifesto">
				<?php foreach ( $chapters as $c ) : ?>
					<div class="ttp-chapter ttp-reveal">
						<span class="big-no"><?php echo esc_html( $c[0] ); ?></span>
						<h3><?php echo esc_html( $c[1] ); ?></h3>
						<p><?php echo esc_html( $c[2] ); ?></p>
					</div>
				<?php endforeach; ?>
			</div>
			<div class="ttp-partners-head ttp-reveal">
				<h3>Mitra Tambang Kami</h3>
				<span>*Nama contoh — dapat diganti</span>
			</div>
			<div class="ttp-reveal">
				<?php foreach ( $partners as $i => $p ) : ?>
					<div class="ttp-partner-row">
						<span class="idx">0<?php echo (int) $i + 1; ?></span>
						<span class="name"><?php echo esc_html( $p[0] ); ?></span>
						<span class="field"><?php echo esc_html( $p[1] ); ?></span>
					</div>
				<?php endforeach; ?>
			</div>
		</div>
	</section>

	<!-- CONTACT -->
	<section class="ttp-section tinted" id="kontak">
		<div class="ttp-container ttp-contact-grid">
			<div class="ttp-contact-info ttp-reveal">
				<p class="ttp-overline" style="animation:none">Kontak</p>
				<h2 class="ttp-h2">Siap <span class="ttp-outline">Bergerak?</span></h2>
				<p class="lead">Ceritakan kebutuhan proyek Anda — tim kami akan menyusun penawaran terbaik dalam 1x24 jam.</p>
				<div class="ttp-contact-lines">
					<div>
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
						+62 812-4392-0403
					</div>
					<div>
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
						gunturg1311@gmail.com
					</div>
					<div>
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>
						Citraland Tallasa City, Kota Makassar
					</div>
				</div>
				<a class="ttp-btn ttp-btn-ghost ttp-btn-wa-ghost" style="margin-top:40px" href="<?php echo esc_url( ttp_wa_link() ); ?>" target="_blank" rel="noopener noreferrer">Chat WhatsApp Langsung</a>
			</div>
			<div class="ttp-reveal">
				<form class="ttp-form" id="ttp-quote-form">
					<input type="text" name="nama" placeholder="Nama Lengkap *" required>
					<input type="text" name="perusahaan" placeholder="Nama Perusahaan">
					<input type="text" name="telepon" placeholder="No. Telepon / WhatsApp *" required>
					<input type="email" name="email" placeholder="Email">
					<select name="layanan" class="full">
						<option>Sewa Alat Berat</option>
						<option>Logistik Pengiriman Alat Berat</option>
						<option>Pengadaan Alat Berat</option>
						<option>Layanan Lainnya</option>
					</select>
					<textarea name="pesan" rows="5" class="full" placeholder="Ceritakan kebutuhan Anda: jenis unit, lokasi proyek, durasi sewa... *" required></textarea>
					<p class="ttp-form-msg" id="ttp-form-msg"></p>
					<button type="submit" class="ttp-btn" id="ttp-submit">Kirim Permintaan Penawaran</button>
				</form>
			</div>
		</div>
	</section>
</main>

<?php
get_footer();
