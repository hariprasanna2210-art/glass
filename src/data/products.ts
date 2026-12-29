import { BRAND_ASSETS } from './company';

export type ProductCategory =
  | 'Architectural Glass'
  | 'Decorative Glass'
  | 'Speciality Glass';

export type GlassSpecimenStyle =
  | 'clear-float'
  | 'tinted-blue'
  | 'reflective-silver'
  | 'toughened-safety'
  | 'laminated-acoustic'
  | 'insulated-igu'
  | 'low-e-coating'
  | 'frosted-satin'
  | 'patterned-fluted'
  | 'textured-cathedral'
  | 'decorative-etched'
  | 'coloured-lacquered'
  | 'mirror-silver'
  | 'custom-bent'
  | 'special-application';

export interface GlassProduct {
  id: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  fullDescription: string;
  applications: string[];
  /**
   * Optional verified specifications. Keep empty or general reference notes
   * unless verified by KL Groups of Industries technical documentation.
   */
  technicalNotes: string[];
  image?: string;
  imageAlt?: string;
  specimenStyle: GlassSpecimenStyle;
  featured?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Architectural Glass',
  'Decorative Glass',
  'Speciality Glass',
];

/**
 * Centralized editable product catalogue.
 * Note: Categories and items represent the configurable product portfolio and supply scope.
 * Availability for manufacturing or trading supply is confirmed per project enquiry.
 */
export const PRODUCTS: GlassProduct[] = [
  // A. ARCHITECTURAL GLASS
  {
    id: 'clear-float-glass',
    name: 'Clear Float Glass',
    category: 'Architectural Glass',
    shortDescription:
      'High-clarity, distortion-free annealed flat glass engineered as the primary foundation for architectural glazing and downstream processing.',
    fullDescription:
      'Clear float glass delivers uniform surface flatness and optical transparency across residential windows, interior partitions, display installations, and downstream value-added processing such as tempering, laminating, and insulating.',
    applications: [
      'Residential Windows & Doors',
      'Commercial Storefronts',
      'Interior Glass Partitions',
      'Base Substrate for Further Processing',
    ],
    technicalNotes: [
      'Available in standard sheet sizes and custom cut-to-size formats upon enquiry.',
      'Compatible with edge polishing, beveling, drilling, and thermal processing.',
      'Confirm thickness and stock availability with our sales desk.',
    ],
    image: BRAND_ASSETS.warehouseSheets,
    imageAlt: 'Stacked crystal-clear float glass sheets in a modern glass warehouse',
    specimenStyle: 'clear-float',
    featured: true,
  },
  {
    id: 'tinted-glass',
    name: 'Tinted Glass',
    category: 'Architectural Glass',
    shortDescription:
      'Body-tinted architectural glass designed to moderate solar glare while introducing subtle blue, grey, bronze, or green architectural depth.',
    fullDescription:
      'Manufactured by incorporating mineral colorants into the molten glass batch, tinted glass softens harsh daylight glare and contributes a cohesive tonal character to building envelopes, canopies, and interior dividers.',
    applications: [
      'Building Facades & Curtain Walls',
      'Solar-Control Windows',
      'Balcony Railings & Balustrades',
      'Interior Accent Partitions',
    ],
    technicalNotes: [
      'Multiple architectural tint tones available subject to supply confirmation.',
      'Can be combined into laminated or insulated glazing units.',
    ],
    specimenStyle: 'tinted-blue',
    featured: true,
  },
  {
    id: 'reflective-glass',
    name: 'Reflective Glass',
    category: 'Architectural Glass',
    shortDescription:
      'Solar-control coated glass offering crisp exterior mirror-like reflections, daytime privacy, and refined commercial tower aesthetics.',
    fullDescription:
      'Reflective glass features a metallic oxide surface coating that reflects a portion of incoming solar radiation, balancing visual privacy during daylight hours with sleek contemporary exterior facades.',
    applications: [
      'Commercial Office Towers',
      'Structural Curtain Walls',
      'Exterior Facade Cladding',
      'Skylights & Atriums',
    ],
    technicalNotes: [
      'Offered in clear and tinted substrate combinations upon project consultation.',
      'Suitable for single glazing or integration into double-glazed assemblies.',
    ],
    image: BRAND_ASSETS.commercialFacade,
    imageAlt: 'Commercial skyscraper facade with reflective architectural curtain wall glass',
    specimenStyle: 'reflective-silver',
    featured: true,
  },
  {
    id: 'toughened-glass',
    name: 'Toughened Glass',
    category: 'Architectural Glass',
    shortDescription:
      'Thermally tempered safety glass processed for enhanced mechanical strength and safer fragmentation characteristics in demanding environments.',
    fullDescription:
      'Toughened (tempered) glass undergoes controlled heating and rapid air quenching to create balanced surface compression, making it well suited for frameless doors, shower enclosures, balustrades, and high-traffic commercial zones.',
    applications: [
      'Frameless Glass Doors & Entrances',
      'Office Partitions & Conference Rooms',
      'Staircase Balustrades & Railings',
      'Shower Enclosures & Commercial Facades',
    ],
    technicalNotes: [
      'All cutting, hole drilling, and edge finishing are completed prior to thermal tempering.',
      'Custom hardware cutouts and polished edges configured to project drawings.',
    ],
    image: BRAND_ASSETS.processingMachinery,
    imageAlt: 'Precision CNC glass processing and edge finishing machinery preparing glass for tempering',
    specimenStyle: 'toughened-safety',
    featured: true,
  },
  {
    id: 'laminated-glass',
    name: 'Laminated Glass',
    category: 'Architectural Glass',
    shortDescription:
      'Multi-layer safety and acoustic glazing bonded with a durable polymer interlayer that retains glass fragments upon impact.',
    fullDescription:
      'Laminated glass bonds two or more glass lites together under heat and pressure with a transparent, tinted, or acoustic interlayer. It supports overhead glazing, security storefronts, and quieter interior workspaces.',
    applications: [
      'Canopies, Skylights & Overhead Glazing',
      'Acoustic Office Partitions',
      'Security Storefronts & Showrooms',
      'Glass Railings & Structural Floors',
    ],
    technicalNotes: [
      'Configurable with clear, frosted, or tinted glass combinations.',
      'Interlayer type and overall makeup tailored to project requirements.',
    ],
    image: BRAND_ASSETS.studioSpecimens,
    imageAlt: 'Precision architectural glass specimens including clear, tinted, frosted, and laminated cross-sections',
    specimenStyle: 'laminated-acoustic',
    featured: true,
  },
  {
    id: 'insulated-glass',
    name: 'Insulated Glass',
    category: 'Architectural Glass',
    shortDescription:
      'Hermetically sealed double or multi-pane glazing units engineered with an insulated air cavity for thermal comfort and acoustic attenuation.',
    fullDescription:
      'Insulated Glass Units (IGUs) separate two or more panes of glass with a precision perimeter spacer and dual-seal system, reducing thermal transfer and exterior noise in commercial and residential architecture.',
    applications: [
      'Energy-Conscious Building Facades',
      'Residential Windows & Sliding Systems',
      'Commercial Curtain Walls',
      'Hospitality & Acoustic Environments',
    ],
    technicalNotes: [
      'Can incorporate Low-E, reflective, tinted, toughened, or laminated panes.',
      'Spacer width and unit thickness specified per framing system.',
    ],
    specimenStyle: 'insulated-igu',
  },
  {
    id: 'low-e-glass',
    name: 'Low-E Glass',
    category: 'Architectural Glass',
    shortDescription:
      'Low-emissivity coated architectural glass engineered to allow generous natural daylight while curbing unwanted infrared heat transfer.',
    fullDescription:
      'Low-E glass uses a microscopically thin, virtually transparent metallic coating that reflects radiant thermal energy, supporting comfortable indoor climates and high visible light transmittance in modern architecture.',
    applications: [
      'High-Performance Commercial Facades',
      'Modern Residential Glazing',
      'Insulated Double-Glazed Windows',
      'Daylit Atriums & Skylights',
    ],
    technicalNotes: [
      'Commonly integrated inside Insulated Glass Units for optimal coating protection.',
      'Optical and thermal options reviewed during technical consultation.',
    ],
    specimenStyle: 'low-e-coating',
  },

  // B. DECORATIVE GLASS
  {
    id: 'frosted-glass',
    name: 'Frosted Glass',
    category: 'Decorative Glass',
    shortDescription:
      'Satin-diffused privacy glass with a soft matte finish that transmits natural daylight while obscuring direct sightlines.',
    fullDescription:
      'Frosted glass softens ambient light across interior rooms without closing off spatial openness. Ideal for executive cabins, washroom enclosures, residential sliding doors, and refined architectural cabinetry.',
    applications: [
      'Executive Office Cabins & Meeting Rooms',
      'Bathroom & Shower Partitions',
      'Residential Interior Doors',
      'Custom Hospitality Dividers',
    ],
    technicalNotes: [
      'Available in uniform satin finish or custom masked privacy bands.',
      'Can be supplied as annealed, toughened, or laminated panels subject to order.',
    ],
    image: BRAND_ASSETS.residentialInterior,
    imageAlt: 'Modern architectural interior featuring frosted satin glass doors and frameless partitions',
    specimenStyle: 'frosted-satin',
    featured: true,
  },
  {
    id: 'patterned-glass',
    name: 'Patterned Glass',
    category: 'Decorative Glass',
    shortDescription:
      'Rolled architectural glass embossed with geometric or linear motifs that sculpt daylight and add refined tactile privacy.',
    fullDescription:
      'Patterned glass introduces subtle optical distortion and rhythmic light play across interior partitions, cabinetry, feature doors, and hospitality screens while maintaining airy visual continuity.',
    applications: [
      'Interior Feature Partitions',
      'Cabinetry & Furniture Inserts',
      'Boutique Hospitality Screens',
      'Decorative Doors & Transoms',
    ],
    technicalNotes: [
      'Pattern options and directional orientation confirmed based on current supply.',
      'Edge finishing available to match framed or frameless installations.',
    ],
    specimenStyle: 'patterned-fluted',
  },
  {
    id: 'textured-glass',
    name: 'Textured Glass',
    category: 'Decorative Glass',
    shortDescription:
      'Surface-sculpted architectural glass offering organic depth, diffused luminosity, and distinctive visual presence.',
    fullDescription:
      'Textured glass elevates contemporary residential and commercial interiors by refracting light through relief surfaces, delivering both privacy and material richness.',
    applications: [
      'Feature Walls & Lobby Panels',
      'Residential Room Dividers',
      'Architectural Lighting Diffusers',
      'Bespoke Retail Displays',
    ],
    technicalNotes: [
      'Custom panel sizing and edge processing available upon enquiry.',
    ],
    specimenStyle: 'textured-cathedral',
  },
  {
    id: 'decorative-glass',
    name: 'Decorative Glass',
    category: 'Decorative Glass',
    shortDescription:
      'Curated architectural glass finishes combining etching, beveling, ceramic styling, and layered visual treatments for signature interiors.',
    fullDescription:
      'Designed for architects and interior designers seeking tailored expression, decorative glass encompasses bespoke surface treatments, clean geometric motifs, and layered glass assemblies for distinctive spaces.',
    applications: [
      'Corporate Reception Areas',
      'Hotel Lobbies & Lounges',
      'Luxury Residential Interiors',
      'Custom Signage & Display Panels',
    ],
    technicalNotes: [
      'Produced or sourced to project design specifications upon technical review.',
    ],
    specimenStyle: 'decorative-etched',
  },
  {
    id: 'coloured-glass',
    name: 'Coloured Glass',
    category: 'Decorative Glass',
    shortDescription:
      'Back-painted and opaque coloured architectural glass delivering crisp glossy depth for wall cladding, kitchens, and commercial interiors.',
    fullDescription:
      'Coloured (lacquered) glass combines the hygienic, easy-to-clean smoothness of flat glass with rich uniform pigment on the reverse face, ideal for contemporary wall paneling, kitchen backsplashes, and retail furniture.',
    applications: [
      'Interior Wall Cladding & Panels',
      'Kitchen Backsplashes & Wardrobes',
      'Commercial Writing Boards',
      'Furniture Tabletops & Retail Counters',
    ],
    technicalNotes: [
      'Intended primarily for interior architectural applications.',
      'Colour palette and safety backing film options discussed per order.',
    ],
    specimenStyle: 'coloured-lacquered',
  },

  // C. SPECIALITY GLASS
  {
    id: 'mirror-glass',
    name: 'Mirror Glass',
    category: 'Speciality Glass',
    shortDescription:
      'High-reflectivity architectural mirror glass engineered for distortion-free clarity in hospitality, residential, and commercial interiors.',
    fullDescription:
      'Architectural mirror glass expands perceived space and amplifies daylight across lobbies, dressing suites, fitness studios, and feature walls, with clean polished or beveled edge profiles.',
    applications: [
      'Hospitality & Hotel Interiors',
      'Residential Bathrooms & Wardrobes',
      'Commercial Gyms & Retail Showrooms',
      'Decorative Beveled Wall Features',
    ],
    technicalNotes: [
      'Available in clear and tinted mirror finishes upon supply verification.',
      'Safety-backed mirror options available for high-traffic installations.',
    ],
    specimenStyle: 'mirror-silver',
  },
  {
    id: 'custom-glass-solutions',
    name: 'Custom Glass Solutions',
    category: 'Speciality Glass',
    shortDescription:
      'Project-specific glass fabrication, precision CNC cutouts, shaping, and bespoke multi-layer combinations built to architectural drawings.',
    fullDescription:
      'When standard catalog dimensions do not match architectural intent, our custom glass solutions align precision cutting, edge polishing, drilling, notching, and specialized glass combinations to your exact project schedule.',
    applications: [
      'Bespoke Architectural Installations',
      'Custom Partition & Door Hardware Systems',
      'Precision-Cut Interior Fixtures',
      'Bulk Contractor Project Schedules',
    ],
    technicalNotes: [
      'Submit CAD drawings, dimensional schedules, or sample briefs via our enquiry desk.',
      'Feasibility, lead times, and processing scope confirmed after engineering review.',
    ],
    image: BRAND_ASSETS.manufacturingFacility,
    imageAlt: 'Modern flat glass manufacturing and custom processing conveyor line',
    specimenStyle: 'custom-bent',
  },
  {
    id: 'special-application-glass',
    name: 'Special Application Glass',
    category: 'Speciality Glass',
    shortDescription:
      'Purpose-selected glazing solutions tailored for industrial enclosures, display systems, and demanding commercial environments.',
    fullDescription:
      'Special application glass addresses technical requirements beyond everyday glazing—spanning industrial viewing assemblies, heavy-duty laminated combinations, and specialized commercial installations sourced or processed to specification.',
    applications: [
      'Industrial Enclosures & Observation Panels',
      'Commercial Display Cases & Counters',
      'Heavy-Duty Architectural Glazing',
      'Specialized Institutional Projects',
    ],
    technicalNotes: [
      'Specification matching and sourcing conducted directly with our technical team.',
    ],
    specimenStyle: 'special-application',
  },
];
