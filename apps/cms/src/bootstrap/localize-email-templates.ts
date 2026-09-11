import type { Core } from '@strapi/strapi';

type EmailTemplateOptions = {
  from: { name: string; email: string };
  response_email: string;
  object: string;
  message: string;
};

type EmailTemplate = {
  display: string;
  icon: string;
  options: EmailTemplateOptions;
};

type EmailTemplates = Record<string, EmailTemplate>;

const ENGLISH_MARKERS = {
  reset_password: {
    object: 'Reset password',
    messageIncludes: 'We heard that you lost your password',
  },
  email_confirmation: {
    object: 'Account confirmation',
    messageIncludes: 'Thank you for registering',
  },
} as const;

const INDONESIAN_TEMPLATES: Record<keyof typeof ENGLISH_MARKERS, Partial<EmailTemplateOptions>> = {
  reset_password: {
    from: { name: 'Panel Admin EDZero', email: 'no-reply@strapi.io' },
    object: 'Atur ulang kata sandi',
    message: `<p>Kami mendengar Anda kehilangan kata sandi. Maaf atas ketidaknyamanannya!</p>

<p>Jangan khawatir! Anda dapat menggunakan tautan berikut untuk mengatur ulang kata sandi:</p>
<p><%= URL %>?code=<%= TOKEN %></p>

<p>Terima kasih.</p>`,
  },
  email_confirmation: {
    from: { name: 'Panel Admin EDZero', email: 'no-reply@strapi.io' },
    object: 'Konfirmasi akun',
    message: `<p>Terima kasih telah mendaftar!</p>

<p>Anda perlu mengonfirmasi alamat email. Silakan klik tautan di bawah ini.</p>

<p><%= URL %>?confirmation=<%= CODE %></p>

<p>Terima kasih.</p>`,
  },
};

function isStillEnglishDefault(template: EmailTemplate, key: keyof typeof ENGLISH_MARKERS) {
  const markers = ENGLISH_MARKERS[key];
  return (
    template.options.object === markers.object &&
    template.options.message.includes(markers.messageIncludes)
  );
}

/** Terjemahkan template email users-permissions jika masih berisi teks default Inggris. */
export async function localizeEmailTemplates(strapi: Core.Strapi) {
  const store = strapi.store({ type: 'plugin', name: 'users-permissions', key: 'email' });
  const templates = (await store.get()) as EmailTemplates | null;

  if (!templates) {
    return;
  }

  let changed = false;
  const next = { ...templates };

  for (const key of Object.keys(ENGLISH_MARKERS) as Array<keyof typeof ENGLISH_MARKERS>) {
    const template = next[key];
    if (!template || !isStillEnglishDefault(template, key)) {
      continue;
    }

    next[key] = {
      ...template,
      options: {
        ...template.options,
        ...INDONESIAN_TEMPLATES[key],
      },
    };
    changed = true;
  }

  if (changed) {
    await store.set({ value: next });
    strapi.log.info('[users-permissions] Localized default email templates to Indonesian.');
  }
}
