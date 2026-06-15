export const CONTACT_INQUIRY_UID = 'api::contact-inquiries.contact-inquiry';

export function getEnumerationTranslationId(uid: string, attribute: string, value: string) {
  return `ijef.enumeration.${uid}.${attribute}.${value}`;
}
