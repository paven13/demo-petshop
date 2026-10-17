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
  // Example for India: '919876543210', UK: '447911123456', US: '15551234567'
  WHATSAPP_NUMBER: '919876543210',

  // PHONE: Human readable format shown to customers
  PHONE_NUMBER: '+91 98765 43210',

  // PHONE TEL: Standard format for tel: link (with + if international)
  PHONE_TEL: '+919876543210',

  // EMAIL: Business contact email
  EMAIL_ADDRESS: 'hello@pawfectshop.example',

  // STORE LOCATION ADDRESS
  SHOP_ADDRESS: {
    street: 'Plot 24, Blossom Meadow Lane',
    area: 'Indiranagar 100ft Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    landmark: 'Opposite Sunshine Animal Care Park',
    fullFormatted: 'Plot 24, Blossom Meadow Lane, Indiranagar 100ft Road, Bengaluru, Karnataka 560038 (Opp. Sunshine Animal Care Park)',
  },

  // GOOGLE MAPS EMBED URL
  // Replace this iframe source with your exact Google Maps Embed link (from Google Maps -> Share -> Embed a map)
  GOOGLE_MAPS_EMBED_URL:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0016921200384!2d77.63842097587848!3d12.971796114881022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16a70e7040b1%3A0x6b8d2e8b233a0104!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',

  // GOOGLE MAPS DIRECTIONS LINK
  GOOGLE_MAPS_DIRECTIONS_URL:
    'https://www.google.com/maps/dir/?api=1&destination=Indiranagar+100ft+Road+Bengaluru+Karnataka+560038',

  // SOCIAL MEDIA (Leave empty or set to valid URLs)
  INSTAGRAM_URL: 'https://instagram.com',
  FACEBOOK_URL: 'https://facebook.com',

  // OPERATING HOURS
  OPENING_HOURS: {
    weekdays: 'Monday – Friday: 9:30 AM – 8:30 PM',
    saturday: 'Saturday: 9:30 AM – 9:00 PM',
    sunday: 'Sunday: 10:00 AM – 8:00 PM',
    notes: 'Friendly, leashed pets are always warmly welcomed inside!',
  },

  // Template flag: Set to false once the store owner has added real contact credentials
  IS_SAMPLE_DATA: true,
};
