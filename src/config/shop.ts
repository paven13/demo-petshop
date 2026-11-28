import type { ShopConfig } from '../types';

/**
 * PAWFECT CENTRAL BUSINESS CONFIGURATION
 * -----------------------------------------------------------------
 * Shop owners can easily customize this single file to update their
 * store details, WhatsApp number, phone, address, and maps.
 * -----------------------------------------------------------------
 */
export const SHOP_CONFIG: ShopConfig = {
  SHOP_NAME: 'Pawfect',
  SHOP_TAGLINE: 'Where Every Paw Belongs',

  // WHATSAPP: Digits only including country code (no spaces, dashes, or + symbol)
  WHATSAPP_NUMBER: '',

  // PHONE: Human readable format shown to customers
  PHONE_NUMBER: '',

  // PHONE TEL: Standard format for tel: link (with + if international)
  PHONE_TEL: '',

  // EMAIL: Business contact email
  EMAIL_ADDRESS: '',

  // STORE LOCATION ADDRESS
  SHOP_ADDRESS: {
    street: '',
    area: '',
    city: '',
    state: '',
    pincode: '',
    landmark: '',
    fullFormatted: '',
  },

  // GOOGLE MAPS EMBED URL
  GOOGLE_MAPS_EMBED_URL: '',

  // GOOGLE MAPS DIRECTIONS LINK
  GOOGLE_MAPS_DIRECTIONS_URL: '',

  // SOCIAL MEDIA (Leave empty or set to valid URLs)
  INSTAGRAM_URL: '',
  FACEBOOK_URL: '',

  // OPERATING HOURS
  OPENING_HOURS: {
    weekdays: '',
    saturday: '',
    sunday: '',
    notes: '',
  },

  // Template flag: Set to true if sample data is used
  IS_SAMPLE_DATA: false,
};
