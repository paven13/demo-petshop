import { SHOP_CONFIG } from '../config/shop';

/**
 * Generate official WhatsApp chat link with properly encoded message.
 */
export function getWhatsAppLink(message?: string): string {
  if (!SHOP_CONFIG.WHATSAPP_NUMBER) return '';
  const base = `https://wa.me/${SHOP_CONFIG.WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Product-specific WhatsApp enquiry message as per specifications:
 * "Hi Pawfect! I'm interested in [PRODUCT_NAME]. Could you please share more details and current availability?"
 */
export function getProductWhatsAppLink(productName: string): string {
  const message = `Hi ${SHOP_CONFIG.SHOP_NAME}! I'm interested in ${productName}. Could you please share more details and current availability?`;
  return getWhatsAppLink(message);
}

/**
 * General shop enquiry WhatsApp message:
 * "Hi Pawfect! I'd like to know more about your pet products and services."
 */
export function getGeneralWhatsAppLink(): string {
  const message = `Hi ${SHOP_CONFIG.SHOP_NAME}! I'd like to know more about your pet products and services.`;
  return getWhatsAppLink(message);
}

/**
 * Quick telephone call link:
 */
export function getPhoneTelLink(): string {
  if (!SHOP_CONFIG.PHONE_TEL) return '';
  return `tel:${SHOP_CONFIG.PHONE_TEL}`;
}

/**
 * Formatted email draft link
 */
export function getEmailMailtoLink(subject = 'Store Enquiry', body = ''): string {
  if (!SHOP_CONFIG.EMAIL_ADDRESS) return '';
  const encodedSub = encodeURIComponent(`[${SHOP_CONFIG.SHOP_NAME}] ${subject}`);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${SHOP_CONFIG.EMAIL_ADDRESS}?subject=${encodedSub}&body=${encodedBody}`;
}

/**
 * Formatted Indian Rupee currency display
 */
export function formatPriceINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
