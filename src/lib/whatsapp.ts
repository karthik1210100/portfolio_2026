/**
 * WhatsApp click-to-chat links, derived from the public phone number so the
 * phone and WhatsApp contact can never drift apart.
 */
export function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8) throw new Error(`not a phone number: "${phone}"`);
  return digits;
}

export function whatsappHref(phone: string, text?: string): string {
  const base = `https://wa.me/${whatsappNumber(phone)}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
