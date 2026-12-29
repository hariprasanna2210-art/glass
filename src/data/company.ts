/**
 * Centralized editable corporate configuration for KL Groups of Industries.
 * Update contact placeholders, WhatsApp number, and social links here.
 */

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Glossy_KL_Groups_Glass_Industry_Logo_82386ceb.png',
  manufacturingFacility: '/src/assets/images/glass_manufacturing_facility_1798255639263.jpg',
  processingMachinery: '/src/assets/images/glass_processing_machinery_1798255639126.jpg',
  warehouseSheets: '/src/assets/images/glass_warehouse_sheets_1798255639951.jpg',
  commercialFacade: '/src/assets/images/commercial_glass_facade_1798255639651.jpg',
  residentialInterior: '/src/assets/images/residential_glass_interior_1798255640260.jpg',
  studioSpecimens: '/src/assets/images/studio_glass_specimens_1798255641329.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'KL GROUPS OF INDUSTRIES',
  shortName: 'KL Groups',
  tagline: 'Your Complete Partner for Glass Manufacturing, Trading & Customized Glass Solutions.',
  address: '[COMPANY ADDRESS]',
  phone: '[PHONE NUMBER]',
  email: '[BUSINESS EMAIL]',
  businessHours: '[BUSINESS HOURS]',
  /**
   * Configurable WhatsApp phone number in international E.164 digits without "+" or spaces.
   * Example: '919876543210'. Leave empty string or placeholder until configured.
   */
  whatsappNumber: '',
  /**
   * Optional webhook / backend API endpoint for contact form submissions.
   * When left empty, the frontend validates the form and prepares a formatted enquiry
   * ready for backend integration or direct WhatsApp/Email dispatch.
   */
  enquiryApiEndpoint: '',
  mapsEmbedQuery: 'KL Groups of Industries',
  socialLinks: [
    { label: 'LinkedIn', href: '#contact-social-linkedin' },
    { label: 'Instagram', href: '#contact-social-instagram' },
    { label: 'Facebook', href: '#contact-social-facebook' },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = COMPANY_INFO.whatsappNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  if (cleanNumber) {
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const recipient = COMPANY_INFO.email.startsWith('[') ? '' : COMPANY_INFO.email;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
