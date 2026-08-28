<?php
/**
 * Fallback template.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>
<main class="ttp-section" style="padding-top:160px">
	<div class="ttp-container">
		<?php if ( have_posts() ) : ?>
			<?php while ( have_posts() ) : the_post(); ?>
				<article <?php post_class(); ?>>
					<h2 class="ttp-h2"><a style="color:#fff;text-decoration:none" href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
					<div style="color:#a1a1aa;line-height:1.8;margin-top:24px"><?php the_content(); ?></div>
				</article>
			<?php endwhile; ?>
		<?php else : ?>
			<p style="color:#a1a1aa">Belum ada konten.</p>
		<?php endif; ?>
	</div>
</main>
<?php
get_footer();
