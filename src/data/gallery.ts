import { BRAND_ASSETS } from './company';

export type GalleryCategory =
  | 'Manufacturing Facility'
  | 'Glass Processing Machinery'
  | 'Glass Products'
  | 'Architectural Glass'
  | 'Residential Glass Applications'
  | 'Commercial Glass Projects'
  | 'Interior Glass Designs';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Manufacturing Facility',
  'Glass Processing Machinery',
  'Glass Products',
  'Architectural Glass',
  'Residential Glass Applications',
  'Commercial Glass Projects',
  'Interior Glass Designs',
];

export interface GalleryItem {
  id: string;
  title: string;
  primaryCategory: GalleryCategory;
  categories: GalleryCategory[];
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
  /**
   * High-resolution photographic asset path (each photograph is used at most once
   * across the entire gallery—zero repeated images).
   */
  image?: string;
  alt: string;
  /**
   * Optional architectural optical plate ID for technical visual studies
   * when no duplicate photograph should be reused.
   */
  plateVariant?: 'igu-cutaway' | 'laminated-study' | 'facade-elevation';
  locationOrNote: string;
}

/**
 * Editable visual portfolio array.
 * Replace or append image paths here to update the corporate gallery.
 * Note: Every photographic asset below is unique and never repeated.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-manufacturing-line',
    title: 'Precision Flat Glass Production Line',
    primaryCategory: 'Manufacturing Facility',
    categories: ['Manufacturing Facility'],
    caption:
      'Wide-span crystal-clear glass sheets travelling across automated steel roller conveyors inside a climate-controlled production bay.',
    aspect: 'landscape',
    image: BRAND_ASSETS.manufacturingFacility,
    alt: 'Modern architectural flat glass manufacturing facility with steel roller conveyor line',
    locationOrNote: 'Glass Manufacturing Division',
  },
  {
    id: 'gal-cnc-processing',
    title: 'CNC Edge Polishing & Precision Processing',
    primaryCategory: 'Glass Processing Machinery',
    categories: ['Glass Processing Machinery', 'Manufacturing Facility'],
    caption:
      'Multi-axis CNC glass machining center performing water-cooled grinding and optical edge beveling on thick architectural glass panels.',
    aspect: 'portrait',
    image: BRAND_ASSETS.processingMachinery,
    alt: 'Industrial CNC glass edge polishing and processing machine with thick glass panel',
    locationOrNote: 'Precision Processing Bay',
  },
  {
    id: 'gal-commercial-tower',
    title: 'Structural Curtain Wall & Commercial Atrium',
    primaryCategory: 'Commercial Glass Projects',
    categories: ['Commercial Glass Projects', 'Architectural Glass'],
    caption:
      'Floor-to-ceiling solar-control double-glazed curtain wall reflecting clear sky geometry across a landmark commercial atrium.',
    aspect: 'landscape',
    image: BRAND_ASSETS.commercialFacade,
    alt: 'Contemporary commercial skyscraper atrium with reflective low-E glass facade',
    locationOrNote: 'Commercial Glazing Showcase',
  },
  {
    id: 'gal-glass-specimens',
    title: 'Architectural Glass Material Portfolio',
    primaryCategory: 'Glass Products',
    categories: ['Glass Products', 'Architectural Glass'],
    caption:
      'Precision-cut reference specimens comparing clear float, crystal blue tinted, silver reflective, frosted satin, fluted patterned, and laminated glazing.',
    aspect: 'square',
    image: BRAND_ASSETS.studioSpecimens,
    alt: 'Studio comparison of six precision-cut architectural glass specimens showing edge refraction',
    locationOrNote: 'Product Reference Samples',
  },
  {
    id: 'gal-residential-interior',
    title: 'Frameless Acoustic Partitions & Frosted Doors',
    primaryCategory: 'Interior Glass Designs',
    categories: ['Interior Glass Designs', 'Residential Glass Applications'],
    caption:
      'Minimalist daylight-filled interior uniting frameless clear partitions, satin frosted privacy doors, and laminated staircase balustrades.',
    aspect: 'portrait',
    image: BRAND_ASSETS.residentialInterior,
    alt: 'Bright contemporary interior with frameless glass partitions, frosted glass door, and glass balustrade',
    locationOrNote: 'Residential & Executive Interior',
  },
  {
    id: 'gal-distribution-warehouse',
    title: 'Architectural Sheet Inventory & Bulk Staging',
    primaryCategory: 'Glass Products',
    categories: ['Glass Products', 'Commercial Glass Projects'],
    caption:
      'High-capacity A-frame glass storage bays organizing clear, low-iron, and solar-tinted stock sheets for wholesale and project dispatch.',
    aspect: 'landscape',
    image: BRAND_ASSETS.warehouseSheets,
    alt: 'Modern glass trading warehouse with organized A-frame racks of architectural glass sheets',
    locationOrNote: 'Glass Trading & Distribution',
  },
  {
    id: 'gal-plate-igu',
    title: 'Double-Glazed Thermal Assembly Study',
    primaryCategory: 'Architectural Glass',
    categories: ['Architectural Glass', 'Commercial Glass Projects'],
    caption:
      'Architectural cross-section illustrating dual-pane glazing, warm-edge perimeter spacer geometry, and low-emissivity radiant reflection.',
    aspect: 'square',
    alt: 'Architectural cross-section diagram of an insulated double-glazed glass unit',
    plateVariant: 'igu-cutaway',
    locationOrNote: 'Illustrative Glazing Architecture',
  },
  {
    id: 'gal-plate-laminated',
    title: 'Laminated Safety & Acoustic Glazing Study',
    primaryCategory: 'Residential Glass Applications',
    categories: ['Residential Glass Applications', 'Interior Glass Designs'],
    caption:
      'Layered architectural glass study showing dual tempered lites bonded across a translucent acoustic interlayer for balustrades and skylights.',
    aspect: 'square',
    alt: 'Architectural material study of multi-layer laminated safety glass with interlayer',
    plateVariant: 'laminated-study',
    locationOrNote: 'Illustrative Safety Profile',
  },
  {
    id: 'gal-plate-elevation',
    title: 'Point-Supported Facade Mullion Elevation',
    primaryCategory: 'Commercial Glass Projects',
    categories: ['Architectural Glass', 'Commercial Glass Projects'],
    caption:
      'Structural glass facade elevation highlighting spider-clamp anchor alignment, silicone weather joints, and balanced daylight modules.',
    aspect: 'landscape',
    alt: 'Architectural technical elevation of a point-supported glass curtain wall facade',
    plateVariant: 'facade-elevation',
    locationOrNote: 'Illustrative Facade System',
  },
];
