import { getPluginPresets, setPluginConfig, type Preset } from '@_sh/strapi-plugin-ckeditor';

/** CKEditor 5 id locale ships with a typo: "PErbarui" instead of "Perbarui". */
const CKEDITOR_ID_TRANSLATION_FIXES = {
  language: 'id',
  dictionary: {
    Update: 'Perbarui',
  },
};

function withCKEditorTranslationFixes(preset: Preset): Preset {
  const existingTranslations = preset.editorConfig?.translations;
  const translations = Array.isArray(existingTranslations)
    ? [...existingTranslations]
    : [];

  translations.push(CKEDITOR_ID_TRANSLATION_FIXES);

  return {
    ...preset,
    editorConfig: {
      ...preset.editorConfig,
      translations,
    },
  };
}

export function configureCKEditorPlugin() {
  const presets = getPluginPresets();

  setPluginConfig({
    presets: Object.values(presets).map((preset) =>
      preset.name === 'defaultHtml' ? withCKEditorTranslationFixes(preset) : preset,
    ),
  });
}
