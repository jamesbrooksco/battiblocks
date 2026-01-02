<?php
/**
 * Block registration.
 *
 * @package BattiBlocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Registers all blocks from build or source directories.
 */
function battiblocks_register_blocks() {
	$build_dir = __DIR__ . '/build/blocks';
	$src_dir   = __DIR__ . '/src/blocks';
	$base_dir  = is_dir( $build_dir ) ? $build_dir : $src_dir;

	if ( ! is_dir( $base_dir ) ) {
		return;
	}

	$block_folders = glob( $base_dir . '/*', GLOB_ONLYDIR );
	if ( empty( $block_folders ) ) {
		return;
	}

	foreach ( $block_folders as $block_folder ) {
		$block_json = $block_folder . '/block.json';
		if ( file_exists( $block_json ) ) {
			register_block_type( $block_json );
		}
	}
}
add_action( 'init', 'battiblocks_register_blocks' );
