export const SPANYX_WHATSAPP_NUMBER = '+9162248786';
export const SPANYX_WHATSAPP_DIGITS = '9162248786';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hi SPANYX Team, I would like to discuss a custom software / AI project and schedule a discovery meeting.';

export function buildWhatsAppUrl(message?: string): string {
  const text = (message || DEFAULT_WHATSAPP_MESSAGE).trim();
  return `https://wa.me/${SPANYX_WHATSAPP_DIGITS}?text=${encodeURIComponent(text)}`;
}

export const SPANYX_WHATSAPP_URL = buildWhatsAppUrl();
