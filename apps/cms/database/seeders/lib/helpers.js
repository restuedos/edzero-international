'use strict';

const { getLocaleCodes, resolveDefaultLocaleCode } = require('./locales');

function mergeLocaleData(item, locale) {
  const shared = item.shared || {};
  const localized = item.locales?.[locale] || {};

  return {
    ...shared,
    ...localized,
  };
}

async function localizedEntryExists(strapi, uid, locale, field, value) {
  const matches = await strapi.documents(uid).findMany({
    filters: { [field]: value },
    locale,
    limit: 1,
  });

  return matches.length > 0;
}

async function seedLocalizedCollection(strapi, uid, items, uniqueField, options = {}) {
  const { publish = true, locales = getLocaleCodes() } = options;
  let created = 0;

  for (const item of items) {
    const defaultData = mergeLocaleData(item, resolveDefaultLocaleCode());
    const uniqueValue = String(defaultData[uniqueField]);

    if (await localizedEntryExists(strapi, uid, resolveDefaultLocaleCode(), uniqueField, uniqueValue)) {
      continue;
    }

    const publishOptions = publish ? { status: 'published' } : {};

    const document = await strapi.documents(uid).create({
      data: defaultData,
      locale: resolveDefaultLocaleCode(),
      ...publishOptions,
    });

    for (const locale of locales) {
      if (locale === resolveDefaultLocaleCode()) continue;

      const localeData = item.locales?.[locale];
      if (!localeData) continue;

      const updateData = { ...localeData };
      // Localized UID (e.g. slug) must be set per locale — shared-only values break i18n updates.
      if (defaultData.slug != null && defaultData.slug !== '') {
        updateData.slug = defaultData.slug;
      }

      await strapi.documents(uid).update({
        documentId: document.documentId,
        locale,
        data: updateData,
        ...publishOptions,
      });
    }

    created += 1;
  }

  return created;
}

async function seedLocalizedSingleType(strapi, uid, item, options = {}) {
  const { locales = getLocaleCodes() } = options;
  const defaultLocale = resolveDefaultLocaleCode();

  const existing = await strapi.documents(uid).findFirst({
    locale: defaultLocale,
  });

  if (existing) {
    return false;
  }

  const document = await strapi.documents(uid).create({
    data: mergeLocaleData(item, defaultLocale),
    locale: defaultLocale,
  });

  for (const locale of locales) {
    if (locale === defaultLocale) continue;

    const localeData = item.locales?.[locale];
    if (!localeData) continue;

    const defaultData = mergeLocaleData(item, defaultLocale);
    const updateData = { ...localeData };
    if (defaultData.slug != null && defaultData.slug !== '') {
      updateData.slug = defaultData.slug;
    }

    await strapi.documents(uid).update({
      documentId: document.documentId,
      locale,
      data: updateData,
    });
  }

  return true;
}

module.exports = {
  getLocaleCodes,
  resolveDefaultLocaleCode,
  localizedEntryExists,
  seedLocalizedCollection,
  seedLocalizedSingleType,
};
