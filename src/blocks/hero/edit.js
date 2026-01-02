import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';

export default function Edit( { attributes, setAttributes } ) {
	const { heading, subheading } = attributes;
	const blockProps = useBlockProps( {
		className: 'battiblocks-hero',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Hero Settings', 'battiblocks' ) }>
					<TextControl
						label={ __( 'Heading', 'battiblocks' ) }
						value={ heading || '' }
						onChange={ ( value ) => setAttributes( { heading: value } ) }
					/>
					<TextControl
						label={ __( 'Subheading', 'battiblocks' ) }
						value={ subheading || '' }
						onChange={ ( value ) => setAttributes( { subheading: value } ) }
					/>
				</PanelBody>
			</InspectorControls>
			<section { ...blockProps }>
				<div className="battiblocks-hero__inner">
					<RichText
						tagName="h2"
						value={ heading }
						placeholder={ __( 'Add a hero heading', 'battiblocks' ) }
						onChange={ ( value ) => setAttributes( { heading: value } ) }
						allowedFormats={ [] }
					/>
					<RichText
						tagName="p"
						value={ subheading }
						placeholder={ __( 'Add a supporting subheading', 'battiblocks' ) }
						onChange={ ( value ) => setAttributes( { subheading: value } ) }
						allowedFormats={ [] }
					/>
				</div>
			</section>
		</>
	);
}
