export interface ShopAddress {
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  fullFormatted: string;
}

export interface OpeningHours {
  weekdays: string;
  saturday: string;
  sunday: string;
  notes?: string;
}

export interface ShopConfig {
  SHOP_NAME: string;
  SHOP_TAGLINE: string;
  WHATSAPP_NUMBER: string; // digits only with country code, e.g. "919876543210"
  PHONE_NUMBER: string; // user-friendly display format
  PHONE_TEL: string; // sanitized for tel: protocol
  EMAIL_ADDRESS: string;
  SHOP_ADDRESS: ShopAddress;
  GOOGLE_MAPS_EMBED_URL: string;
  GOOGLE_MAPS_DIRECTIONS_URL: string;
  INSTAGRAM_URL?: string;
  FACEBOOK_URL?: string;
  OPENING_HOURS: OpeningHours;
  IS_SAMPLE_DATA: boolean; // Flag to indicate template/sample state
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  accentColor?: string;
  popularPicksCount?: number;
}

export interface Product {
  id: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  price?: number; // in INR
  originalPrice?: number;
  badge?: 'Pet Favourite' | 'Popular Pick' | 'Nutritious Choice' | 'Bestseller' | 'Staff Pick';
  image: string;
  suitableFor: string; // "Dogs", "Cats", "All Pets"
  tags?: string[];
}

export interface ServiceOffering {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  petParent: string;
  petName: string;
  petBreed: string;
  quote: string;
  verifiedLocalCustomer: boolean;
  avatar: string;
}

export interface ContactFormData {
  fullName: string;
  contactInfo: string;
  enquiryType: string;
  message: string;
}
