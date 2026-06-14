/**
 * Generates admin translation packs:
 * - apps/cms/src/admin/translations/id-custom.ts
 * - apps/cms/src/admin/translations/en-custom.ts
 *
 * Strategy:
 * 1. Merge official Strapi locale from all packages
 * 2. Overlay supplemental JSON (id / en)
 * 3. Overlay content-type UI labels (field headers + display names)
 * 4. Mirror selected content-manager keys without plugin prefix (Strapi ViewSettingsMenu bug)
 * 5. Apply IJEF branding overrides
 *
 * Run: node apps/cms/scripts/generate-id-translations.mjs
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

const BRANDING_ID = {
  'app.components.Select.placeholder': 'Pilih',
  'components.InputSelect.option.placeholder': '\u200B',
  selectButtonTitle: 'Pilih',
  'global.select': 'Pilih',
  'Auth.form.welcome.title': 'Selamat datang!',
  'Auth.form.welcome.subtitle': 'Masuk ke panel konten LPK IJEF CORP',
  'Auth.form.button.login': 'Masuk',
  'HomePage.header.title': 'Halo, {name}',
  'HomePage.header.subtitle': 'Selamat datang di IJEF CMS',
  'app.components.LeftMenu.navbrand.title': 'IJEF CMS',
  'app.components.LeftMenu.navbrand.workplace': 'Panel Konten',
  'Settings.application.title': 'Pengaturan IJEF',
  'Settings.application.description': 'Kelola identitas dan preferensi CMS LPK IJEF CORP',
  'global.plugins.i18n': 'Internasionalisasi',
  'i18n.plugin.name': 'Internasionalisasi',
  'ijef.content-manager.list.row-number': 'No',
};

const BRANDING_EN = {
  'Auth.form.welcome.title': 'Welcome!',
  'Auth.form.welcome.subtitle': 'Sign in to LPK IJEF CORP content panel',
  'app.components.LeftMenu.navbrand.title': 'IJEF CMS',
  'app.components.LeftMenu.navbrand.workplace': 'Content Panel',
  'HomePage.header.subtitle': 'Welcome to IJEF CMS',
  'ijef.content-manager.list.row-number': 'No',
};

const supplementalId = loadJson(path.join(TRANSLATIONS_DIR, 'supplemental-id.json'));
const supplementalEn = loadJson(path.join(TRANSLATIONS_DIR, 'supplemental-en.json'));
const uiLabels = loadJson(path.join(TRANSLATIONS_DIR, 'content-type-ui-labels.json'));

const idMerged = applyBareContentManagerAliases({
  ...mergeOfficialLocale('id'),
  ...buildContentTypeLabels(uiLabels, 'id'),
  ...supplementalId,
  ...BRANDING_ID,
});

const enMerged = applyBareContentManagerAliases({
  ...mergeOfficialLocale('en'),
  ...buildContentTypeLabels(uiLabels, 'en'),
  ...supplementalEn,
  ...BRANDING_EN,
});

writeTranslationFile(path.join(TRANSLATIONS_DIR, 'id-custom.ts'), 'idCustomTranslations', idMerged);
writeTranslationFile(path.join(TRANSLATIONS_DIR, 'en-custom.ts'), 'enCustomTranslations', enMerged);
