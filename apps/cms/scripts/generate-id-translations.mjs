/**
 * Generates admin translation packs:
 * - apps/cms/src/admin/translations/id-custom.ts
 * - apps/cms/src/admin/translations/en-custom.ts
 *
 * Sumber edit manual (per bahasa):
 * - supplemental-id.json / supplemental-en.json — override teks admin
 * - content-type-ui-labels.json — label field & tipe konten EDZero
 *
 * Output id-custom.ts / en-custom.ts adalah artefak build (jangan edit manual).
 *
 * Urutan merge (ID):
 * 1. Locale resmi Strapi (node_modules)
 * 2. Label UI tipe konten & enumerasi
 * 3. supplemental-id.json
 * 4. Kosakata branding & draf/terbit (konstanta di skrip ini)
 *
 * Run: npm run translations:generate --workspace=cms
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const NODE_MODULES = path.resolve(ROOT, '../../node_modules');
const TRANSLATIONS_DIR = path.join(ROOT, 'src/admin/translations');

const PACKAGES = [
  {
    dir: '@strapi/admin/dist/admin/admin/src/translations',
    prefix: '',
  },
  {
    dir: '@strapi/content-manager/dist/admin/translations',
    prefix: 'content-manager.',
  },
  {
    dir: '@strapi/content-type-builder/dist/admin/translations',
    prefix: 'content-type-builder.',
  },
  {
    dir: '@strapi/plugin-users-permissions/dist/admin/translations',
    prefix: '',
  },
  {
    dir: '@strapi/email/dist/admin/translations',
    prefix: '',
  },
  {
    dir: '@strapi/upload/dist/admin/translations',
    prefix: 'upload.',
  },
  {
    dir: '@strapi/i18n/dist/admin/translations',
    prefix: 'i18n.',
  },
];

const BARE_CONTENT_MANAGER_KEYS = [
  'containers.list.displayedFields',
  'components.ViewSettings.tooltip',
];

function parseTranslations(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const src = fs.readFileSync(filePath, 'utf8');
  const obj = {};
  const quoted = /^\s*"((?:\\.|[^"\\])*)"\s*:\s*"((?:\\.|[^"\\])*)"\s*,?\s*$/gm;
  let m;
  while ((m = quoted.exec(src))) {
    obj[m[1].replace(/\\"/g, '"')] = m[2].replace(/\\"/g, '"').replace(/\\n/g, '\n');
  }
  const bare = /^\s*([A-Za-z][A-Za-z0-9_.-]*)\s*:\s*"((?:\\.|[^"\\])*)"\s*,?\s*$/gm;
  while ((m = bare.exec(src))) {
    obj[m[1]] = m[2];
  }
  return obj;
}

function mergeOfficialLocale(locale) {
  const merged = {};
  for (const pkg of PACKAGES) {
    const localePath = path.join(NODE_MODULES, pkg.dir, `${locale}.json.mjs`);
    const trad = parseTranslations(localePath);
    for (const [key, value] of Object.entries(trad)) {
      merged[pkg.prefix + key] = value;
    }
  }
  return merged;
}

function loadJson(filePath) {
  return fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : {};
}

function buildCtbLabels(uiLabels, localeKey) {
  const labels = {};

  for (const [uid, translation] of Object.entries(uiLabels.uids ?? {})) {
    if (translation?.[localeKey]) {
      labels[uid] = translation[localeKey];
    }
  }

  for (const [uid, translation] of Object.entries(uiLabels.ctb?.components ?? {})) {
    if (translation?.[localeKey]) {
      labels[uid] = translation[localeKey];
    }
  }

  for (const [category, translation] of Object.entries(uiLabels.ctb?.componentCategories ?? {})) {
    if (!translation?.[localeKey]) {
      continue;
    }
    labels[category] = translation[localeKey];
    labels[category.charAt(0).toUpperCase() + category.slice(1)] = translation[localeKey];
  }

  return labels;
}

function buildEnumerationLabels(uiLabels, localeKey) {
  const labels = {};

  for (const enumeration of uiLabels.enumerations ?? []) {
    for (const [value, translations] of Object.entries(enumeration.values ?? {})) {
      if (!translations?.[localeKey]) {
        continue;
      }
      labels[`edzero.enumeration.${enumeration.uid}.${enumeration.attribute}.${value}`] =
        translations[localeKey];
    }
  }

  return labels;
}

function buildContentTypeLabels(uiLabels, localeKey) {
  const labels = {};

  for (const [displayName, translations] of Object.entries(uiLabels.displayNames ?? {})) {
    labels[displayName] = translations[localeKey];
  }

  for (const contentType of uiLabels.contentTypes ?? []) {
    for (const attribute of contentType.attributes) {
      const fieldLabels = uiLabels.fields?.[attribute];
      if (!fieldLabels?.[localeKey]) {
        continue;
      }
      labels[`content-manager.content-types.${contentType.uid}.${attribute}`] =
        fieldLabels[localeKey];
    }
  }

  return labels;
}

function applyBareContentManagerAliases(merged) {
  for (const bareKey of BARE_CONTENT_MANAGER_KEYS) {
    const prefixedKey = `content-manager.${bareKey}`;
    if (merged[prefixedKey]) {
      merged[bareKey] = merged[prefixedKey];
    }
  }
  return merged;
}

/** Plugin registerTrads() exposes keys with plugin id prefix; mirror them in app translations. */
function applyPluginPrefixedAliases(merged) {
  const result = { ...merged };

  for (const [key, value] of Object.entries(merged)) {
    if (
      key.startsWith('Settings.email.') ||
      key.startsWith('SettingsNav.') ||
      key.startsWith('Settings.capabilities.') ||
      key === 'link'
    ) {
      result[`email.${key}`] = value;
    }

    const usersPermissionsPrefixes = [
      'Email.',
      'PopUpForm.',
      'HeaderNav.',
      'EditForm.',
      'Providers.',
      'Settings.section-label',
      'List.',
    ];

    if (usersPermissionsPrefixes.some((prefix) => key.startsWith(prefix) || key === prefix)) {
      result[`users-permissions.${key}`] = value;
    }
  }

  return result;
}

/** Widget registry uses `widget.*` keys; UI components use `HomePage.widget.*`. */
function applyWidgetAliases(merged) {
  const result = { ...merged };

  for (const [key, value] of Object.entries(merged)) {
    if (key.startsWith('HomePage.widget.')) {
      result[key.replace('HomePage.', '')] = value;
    }
  }

  return result;
}

/**
 * Some plugins register translations with a prefix but read bare keys at runtime
 * (upload `list.*`, CTB AI chat `chat.*`).
 */
function applyUnprefixedAliases(merged) {
  const result = { ...merged };

  for (const [key, value] of Object.entries(merged)) {
    if (key.startsWith('upload.list.')) {
      result[key.slice('upload.'.length)] = value;
    }

    if (key.startsWith('content-type-builder.chat.')) {
      result[key.slice('content-type-builder.'.length)] = value;
    }

    if (key.startsWith('content-manager.preview.')) {
      result[key.slice('content-manager.'.length)] = value;
    }
  }

  if (result['global.cancel'] && !result.cancel) {
    result.cancel = result['global.cancel'];
  }

  return result;
}

/** Prevent formatjs MISSING_TRANSLATION when official `id` locale omits keys present in `en`. */
function ensureIdCompleteness(idMerged, enMerged) {
  const result = { ...idMerged };

  for (const [key, value] of Object.entries(enMerged)) {
    if (!(key in result)) {
      result[key] = value;
    }
  }

  return result;
}

function writeTranslationFile(outPath, exportName, merged) {
  const lines = Object.entries(merged)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value)},`);

  const output = `/**
 * Terjemahan admin Strapi (${exportName.includes('id') ? 'Indonesia' : 'English'}).
 * Dihasilkan oleh scripts/generate-id-translations.mjs — jangan edit manual.
 */
export const ${exportName}: Record<string, string> = {
${lines.join('\n')}
};
`;

  fs.writeFileSync(outPath, output);
  console.log(`Generated ${Object.keys(merged).length} keys -> ${outPath}`);
}

/**
 * Satu istilah untuk alur draf & terbit di seluruh admin.
 * - Terbitkan: aksi (tombol, izin, dialog)
 * - Diterbitkan: status (badge, tab, filter, kolom)
 * - Batalkan terbit: aksi tarik dari terbit
 * - Draf: status draft
 */
const PUBLICATION_VOCABULARY_ID = {
  'app.utils.publish': 'Terbitkan',
  'app.utils.published': 'Diterbitkan',
  'app.utils.unpublish': 'Batalkan terbit',
  'app.utils.already-published': 'Sudah diterbitkan',
  'app.utils.ready-to-publish': 'Siap diterbitkan',
  'app.utils.ready-to-publish-changes': 'Siap diterbitkan (perubahan)',
  'app.utils.ready-to-unpublish-changes': 'Siap dibatalkan terbit',
  'content-manager.actions.unpublish.dialog.body': 'Apakah Anda yakin ingin membatalkan terbit entri ini?',
  'content-manager.actions.unpublish.dialog.option.keep-draft': 'Batalkan terbit dan simpan draf terakhir',
  'content-manager.actions.unpublish.dialog.option.replace-draft': 'Batalkan terbit dan ganti draf terakhir',
  'content-manager.actions.unpublish.dialog.radio-label':
    'Pilih opsi untuk membatalkan terbit dokumen.',
  'content-manager.actions.unpublish.error': 'Terjadi kesalahan saat membatalkan terbit dokumen.',
  'content-manager.bulk-publish.already-published': 'Sudah diterbitkan',
  'content-manager.bulk-publish.modified': 'Siap diterbitkan (perubahan)',
  'content-manager.bulk-publish.waiting-for-action': 'Menunggu tindakan',
  'content-manager.bulk-unpublish.already-unpublished': 'Belum diterbitkan',
  'content-manager.components.Select.draft-info-title': 'Draf',
  'content-manager.components.Select.publish-info-title': 'Diterbitkan',
  'content-manager.containers.Edit.information.draftVersion': 'versi draf',
  'content-manager.containers.Edit.information.publishedVersion': 'versi diterbitkan',
  'content-manager.containers.edit.information.last-draft.label': 'Diperbarui',
  'content-manager.containers.edit.information.last-published.label': 'Diterbitkan',
  'content-manager.containers.edit.tabs.draft': 'Draf',
  'content-manager.containers.edit.tabs.published': 'Diterbitkan',
  'content-manager.containers.List.draft': 'Draf',
  'content-manager.containers.List.published': 'Diterbitkan',
  'content-manager.containers.List.modified': 'Diubah',
  'content-manager.containers.List.statusFilter.draft': 'Draf (belum diterbitkan)',
  'content-manager.containers.List.statusFilter.published': 'Diterbitkan (semua)',
  'content-manager.containers.List.statusFilter.publishedModified': 'Diterbitkan (diubah)',
  'content-manager.containers.List.statusFilter.publishedUnmodified': 'Diterbitkan (belum diubah)',
  'content-manager.containers.list.selectedEntriesModal.title': 'Terbitkan entri',
  'content-manager.popUpWarning.bodyMessage.contentType.publish.all':
    'Apakah Anda yakin ingin menerbitkan entri ini?',
  'content-manager.popUpWarning.bodyMessage.contentType.unpublish.all':
    'Apakah Anda yakin ingin membatalkan terbit entri ini?',
  'content-manager.popUpWarning.warning.has-draft-relations.message':
    'Entri ini terkait dengan {count, plural, one {# entri draf} other {# entri draf}}. Menerbitkannya dapat menyebabkan tautan rusak di aplikasi Anda.',
  'content-manager.popUpwarning.warning.has-draft-relations.button-confirm': 'Ya, terbitkan',
  'content-manager.popUpWarning.warning.publish-question': 'Apakah Anda tetap ingin menerbitkannya?',
  'content-manager.popUpWarning.warning.unpublish':
    'Jika Anda tidak menerbitkan konten ini, konten akan otomatis menjadi draf.',
  'content-manager.popUpWarning.warning.unpublish-question':
    'Apakah Anda yakin tidak ingin menerbitkannya?',
  'content-manager.relation.publicationState.draft': 'Draf',
  'content-manager.relation.publicationState.published': 'Diterbitkan',
  'content-manager.success.record.publish': 'Berhasil diterbitkan',
  'content-manager.success.record.publishing': 'Menerbitkan...',
  'content-manager.success.record.unpublish': 'Terbit dibatalkan',
  'content-manager.success.records.publish': 'Berhasil diterbitkan.',
  'content-manager.success.records.unpublish': 'Terbit berhasil dibatalkan.',
  'content-manager.success.records.delete': 'Berhasil dihapus.',
  'content-manager.listView.validation.errors.message':
    'Pastikan semua bidang valid sebelum menerbitkan (bidang wajib, batas karakter, dll.).',
  'content-manager.widget.last-published.title': 'Entri terakhir diterbitkan',
  'content-manager.widget.last-published.no-data': 'Belum ada entri diterbitkan',
  'content-type-builder.popUpWarning.draft-publish.message':
    'Jika Anda menonaktifkan draf & terbit, draf Anda akan dihapus.',
  'i18n.CMEditViewBulkLocale.draft-relation-warning':
    'Beberapa lokal terkait dengan entri draf. Menerbitkannya dapat menyebabkan tautan rusak di aplikasi Anda.',
  'i18n.CMEditViewBulkLocale.publication-status': 'Status terbit',
  'i18n.CMEditViewBulkLocale.publish-title': 'Terbitkan beberapa lokal',
  'i18n.CMEditViewBulkLocale.unpublish-title': 'Batalkan terbit beberapa lokal',
  'i18n.Settings.list.actions.publishAdditionalInfos':
    'Ini akan menerbitkan versi lokal aktif <em>(dari Internasionalisasi)</em>',
  'i18n.Settings.list.actions.unpublishAdditionalInfos':
    'Ini akan membatalkan terbit versi lokal aktif <em>(dari Internasionalisasi)</em>',
  'Settings.roles.form.permissions.publish': 'Terbitkan',
  'Settings.webhooks.event.publish-tooltip':
    'Acara ini hanya ada untuk konten dengan sistem draf & terbit diaktifkan',
  'tours.contentManager.Publish.title': 'Terbitkan',
  'tours.overview.contentManager.label': 'Buat dan terbitkan konten',
};

const CTB_VOCABULARY_ID = {
  'content-type-builder.plugin.name': 'Pembuat Tipe Konten',
  'global.plugins.content-type-builder': 'Pembuat Tipe Konten',
  'content-type-builder.search.placeholder': 'Cari',
  'Content Type Builder': 'Pembuat Tipe Konten',
};

const CTB_VOCABULARY_EN = {
  'content-type-builder.plugin.name': 'Content-Type Builder',
  'global.plugins.content-type-builder': 'Content-Type Builder',
  'content-type-builder.search.placeholder': 'Search',
};

const BRANDING_ID = {
  'app.components.Select.placeholder': 'Pilih',
  'components.InputSelect.option.placeholder': '\u200B',
  selectButtonTitle: 'Pilih',
  'global.select': 'Pilih',
  'search.placeholder': 'Cari',
  'Auth.form.welcome.title': 'Selamat datang!',
  'Auth.form.welcome.subtitle': 'Masuk ke panel konten EDZero International',
  'Auth.form.button.login': 'Masuk',
  'HomePage.header.title': 'Halo, {name}',
  'HomePage.header.subtitle': 'Selamat datang di EDZero CMS',
  'app.components.LeftMenu.navbrand.title': 'EDZero CMS',
  'app.components.LeftMenu.navbrand.workplace': 'Panel Konten',
  'Settings.application.title': 'Pengaturan EDZero',
  'Settings.application.description': 'Kelola identitas dan preferensi CMS EDZero International',
  'global.plugins.i18n': 'Internasionalisasi',
  'i18n.plugin.name': 'Internasionalisasi',
  'edzero.content-manager.list.row-number': 'No',
};

const BRANDING_EN = {
  'Auth.form.welcome.title': 'Welcome!',
  'Auth.form.welcome.subtitle': 'Sign in to EDZero International content panel',
  'app.components.LeftMenu.navbrand.title': 'EDZero CMS',
  'app.components.LeftMenu.navbrand.workplace': 'Content Panel',
  'HomePage.header.subtitle': 'Welcome to EDZero CMS',
  'edzero.content-manager.list.row-number': 'No',
};

const supplementalId = loadJson(path.join(TRANSLATIONS_DIR, 'supplemental-id.json'));
const supplementalEn = loadJson(path.join(TRANSLATIONS_DIR, 'supplemental-en.json'));
const uiLabels = loadJson(path.join(TRANSLATIONS_DIR, 'content-type-ui-labels.json'));

const idBase = applyBareContentManagerAliases({
  ...mergeOfficialLocale('id'),
  ...buildContentTypeLabels(uiLabels, 'id'),
  ...buildEnumerationLabels(uiLabels, 'id'),
  ...buildCtbLabels(uiLabels, 'id'),
  ...supplementalId,
  ...BRANDING_ID,
  ...PUBLICATION_VOCABULARY_ID,
  ...CTB_VOCABULARY_ID,
});

const enBase = applyBareContentManagerAliases({
  ...mergeOfficialLocale('en'),
  ...buildContentTypeLabels(uiLabels, 'en'),
  ...buildEnumerationLabels(uiLabels, 'en'),
  ...buildCtbLabels(uiLabels, 'en'),
  ...supplementalEn,
  ...BRANDING_EN,
  ...CTB_VOCABULARY_EN,
});

function transformMerged(base) {
  return applyUnprefixedAliases(applyWidgetAliases(applyPluginPrefixedAliases(base)));
}

const idMerged = ensureIdCompleteness(transformMerged(idBase), transformMerged(enBase));

const enMerged = transformMerged(enBase);

writeTranslationFile(path.join(TRANSLATIONS_DIR, 'id-custom.ts'), 'idCustomTranslations', idMerged);
writeTranslationFile(path.join(TRANSLATIONS_DIR, 'en-custom.ts'), 'enCustomTranslations', enMerged);
