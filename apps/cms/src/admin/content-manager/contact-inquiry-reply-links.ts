export function formatPhoneForWhatsApp(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');

  if (!digits) {
    return null;
  }

  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }

  return digits;
}

export function buildWhatsAppUrl(phone: string, text?: string): string | null {
  const formatted = formatPhoneForWhatsApp(phone);

  if (!formatted) {
    return null;
  }

  const base = `https://wa.me/${formatted}`;

  if (!text?.trim()) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(text.trim())}`;
}

export function buildMailtoUrl(options: {
  email: string;
  subject?: string;
  body?: string;
}): string | null {
  const email = options.email.trim();

  if (!email) {
    return null;
  }

  const params = new URLSearchParams();

  if (options.subject?.trim()) {
    params.set('subject', options.subject.trim());
  }

  if (options.body?.trim()) {
    params.set('body', options.body.trim());
  }

  const query = params.toString();

  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

export function buildContactInquiryReplyContent(options: {
  name: string;
  subject: string;
  message: string;
  adminLocale: string;
}) {
  const name = options.name.trim() || '—';
  const subject = options.subject.trim();
  const message = options.message.trim();
  const isEnglish = options.adminLocale.toLowerCase().startsWith('en');

  const emailSubject = subject ? `Re: ${subject}` : isEnglish ? 'Re: Your inquiry' : 'Re: Pesan Anda';

  const emailBody = isEnglish
    ? `Hello ${name},\n\nThank you for contacting EDZero International${subject ? ` regarding "${subject}"` : ''}.\n\n${message ? `Your message:\n${message}\n\n` : ''}`
    : `Halo ${name},\n\nTerima kasih telah menghubungi EDZero International${subject ? ` mengenai "${subject}"` : ''}.\n\n${message ? `Pesan Anda:\n${message}\n\n` : ''}`;

  const whatsAppText = isEnglish
    ? `Hello ${name}, thank you for contacting EDZero International.`
    : `Halo ${name}, terima kasih telah menghubungi EDZero International.`;

  return {
    emailSubject,
    emailBody,
    whatsAppText,
  };
}
