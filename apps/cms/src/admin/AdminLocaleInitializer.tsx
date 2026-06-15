import { useEffect, useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useAuth } from '@strapi/admin/strapi-admin';

import { CtbUiLocaleSync } from './content-type-builder/CtbUiLocaleSync';

const DEFAULT_ADMIN_LOCALE = 'id';
const ADMIN_LANGUAGE_STORAGE_KEY = 'strapi-admin-language';
const PLUGIN_ID = 'ijef-locale';

function normalizeAdminLocale(locale: string) {
  const normalized = locale.toLowerCase();

  if (normalized === 'id' || normalized.startsWith('id-')) {
    return 'id';
  }

  if (normalized === 'en' || normalized.startsWith('en-')) {
    return 'en';
  }

  return locale;
}

/**
 * Syncs admin UI locale with profile "Bahasa antarmuka".
 * When unset (Pilih), defaults to Indonesian.
 */
export function AdminLocaleInitializer({
  setPlugin,
}: {
  setPlugin: (pluginId: string) => void;
}) {
  const user = useAuth('IJEF AdminLocaleInitializer', (state) => state.user);
  const dispatch = useDispatch();

  useLayoutEffect(() => {
    setPlugin(PLUGIN_ID);
  }, [setPlugin]);

  useEffect(() => {
    if (!user) {
      return;
    }

    const locale = user.preferedLanguage
      ? normalizeAdminLocale(user.preferedLanguage)
      : DEFAULT_ADMIN_LOCALE;

    dispatch({ type: 'admin/setLocale', payload: locale });
    window.localStorage.setItem(ADMIN_LANGUAGE_STORAGE_KEY, locale);
    document.documentElement.setAttribute('lang', locale);
  }, [dispatch, user]);

  return (
    <>
      <CtbUiLocaleSync />
    </>
  );
}
