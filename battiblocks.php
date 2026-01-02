<?php
/**
 * Plugin Name:       BattiBlocks
 * Plugin URI:        https://example.com/battiblocks
 * Description:       A collection of custom Gutenberg blocks for WordPress.
 * Version:           0.1.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            BattiBlocks
 * Author URI:        https://example.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       battiblocks
 * Domain Path:       /languages
 *
 * @package BattiBlocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/blocks.php';
