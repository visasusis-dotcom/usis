// EDITA AQUÍ el número y el mensaje predefinido de WhatsApp.
// Formato internacional sin "+" ni espacios. Ejemplos:
//   +1 (555) 123-4567 → "15551234567"
//   +52 55 1234 5678  → "5215512345678"
export const WHATSAPP_PHONE = "12563372968";

export const WHATSAPP_DEFAULT_MESSAGE_ES =
  "Hola, completé el cuestionario de la Guía Educativa y necesito orientación de un abogado de inmigración.";

export const WHATSAPP_DEFAULT_MESSAGE_EN =
  "Hi, I completed the Educational Guide quiz and need advice from an immigration attorney.";

export function whatsappLink(locale: string, message?: string) {
  const text =
    message ||
    (locale === "en"
      ? WHATSAPP_DEFAULT_MESSAGE_EN
      : WHATSAPP_DEFAULT_MESSAGE_ES);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}
