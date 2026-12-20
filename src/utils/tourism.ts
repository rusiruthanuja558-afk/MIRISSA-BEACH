export type Language = 'en' | 'si';

export type GalleryCategory = 'all' | 'aerial' | 'landmarks' | 'marine' | 'harbour';

export interface GalleryItemMeta {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
}

export interface LandmarkCoord {
  id: string;
  xPercent: number;
  yPercent: number;
  lat: number;
  lng: number;
}

export interface InquiryFormData {
  name: string;
  email: string;
  travelMonth: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormData, 'required' | 'email'>>;
}

export type SeasonRating = 'peak' | 'shoulder' | 'monsoon';

export function filterGalleryItems<T extends GalleryItemMeta>(
  items: readonly T[],
  category: GalleryCategory
): T[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function stepLightboxIndex(current: number, delta: number, length: number): number {
  if (length <= 0) {
    return -1;
  }
  return ((current + delta) % length + length) % length;
}

export function getSeasonRating(monthIndex: number): SeasonRating {
  // 0 = Jan ... 11 = Dec
  // Mirissa peak calm season & whale watching: Nov (10) - Apr (3)
  if (monthIndex === 10 || monthIndex === 11 || monthIndex === 0 || monthIndex === 1 || monthIndex === 2 || monthIndex === 3) {
    return 'peak';
  }
  // Shoulder months: May (4), Sep (8), Oct (9)
  if (monthIndex === 4 || monthIndex === 8 || monthIndex === 9) {
    return 'shoulder';
  }
  // Southwest monsoon stronger surf: Jun (5), Jul (6), Aug (7)
  return 'monsoon';
}

export function validateInquiryForm(data: InquiryFormData): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormData, 'required' | 'email'>> = {};
  if (!data.name.trim()) {
    errors.name = 'required';
  }
  const email = data.email.trim();
  if (!email) {
    errors.email = 'required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'email';
  }
  if (!data.message.trim()) {
    errors.message = 'required';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppUrl(localPhone: string, message?: string): string {
  const digits = localPhone.replace(/\D/g, '');
  const international = digits.startsWith('0') ? `94${digits.slice(1)}` : digits;
  const base = `https://wa.me/${international}`;
  if (message && message.trim()) {
    return `${base}?text=${encodeURIComponent(message.trim())}`;
  }
  return base;
}

export function buildMailtoUrl(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildTelUrl(localPhone: string): string {
  const digits = localPhone.replace(/\D/g, '');
  const international = digits.startsWith('0') ? `+94${digits.slice(1)}` : `+${digits}`;
  return `tel:${international}`;
}

export function buildGoogleMapsUrl(lat: number, lng: number, label?: string): string {
  const q = label ? `${lat},${lng} (${label})` : `${lat},${lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function getLandmarkById<T extends LandmarkCoord>(
  landmarks: readonly T[],
  id: string
): T | undefined {
  return landmarks.find((item) => item.id === id) ?? landmarks[0];
}
