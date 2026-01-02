import { RichText, useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { heading, subheading } = attributes;

	return (
		<section { ...useBlockProps.save( { className: 'battiblocks-hero' } ) }>
			<div className="battiblocks-hero__inner">
				<RichText.Content tagName="h2" value={ heading } />
				<RichText.Content tagName="p" value={ subheading } />
			</div>
		</section>
	);
}
