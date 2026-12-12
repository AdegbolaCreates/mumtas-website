export const BRAND_CONFIG = {
  name: 'MUMTAS',
  tagline: 'Indulge in Taste. Embrace Your Beauty.',
  heroHeadline: 'One Brand. Three Beautiful Experiences.',
  heroSupportingText:
    'From exquisite cakes and unforgettable catering to flawless makeup and indulgent lip care, Mumtas brings life’s sweetest and most beautiful moments together.',
  whatsappNumberRaw: '2348113100230',
  whatsappDisplay: '+234 811 310 0230',
  tiktokHandle: '@mumtaz.beauty',
  tiktokUrl: 'https://www.tiktok.com/@mumtaz.beauty',
  instagramHandle: '@mumtas.house',
  instagramUrl: 'https://www.instagram.com/',
  email: 'concierge@mumtaslifestyle.com',
  location: 'Lagos, Nigeria · Nationwide Lip Studio Delivery',
  hours: 'Monday – Saturday, 9:00 AM – 7:00 PM WAT',
} as const;

export const MEDIA_ASSETS = {
  heroEditorial: '/src/assets/images/hero_mumtas_editorial_1797096315205.jpg',
  culinaryCake: '/src/assets/images/culinary_signature_cake_1797096315546.jpg',
  culinaryCatering: '/src/assets/images/culinary_catering_platter_1797096314924.jpg',
  beautyBridal: '/src/assets/images/beauty_bridal_glam_1797096317817.jpg',
  beautyTraditional: '/src/assets/images/beauty_traditional_glam_1797096317724.jpg',
  lipStudioCollection: '/src/assets/images/lip_studio_collection_1797096318536.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
