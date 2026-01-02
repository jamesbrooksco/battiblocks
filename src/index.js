import { registerBlockType } from '@wordpress/blocks';

import heroBlock from './blocks/hero/block.json';
import edit from './blocks/hero/edit';
import save from './blocks/hero/save';

registerBlockType( heroBlock.name, {
	...heroBlock,
	edit,
	save,
} );
