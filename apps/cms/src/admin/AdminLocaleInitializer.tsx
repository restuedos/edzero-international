import { useEffect, useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useAuth } from '@strapi/admin/strapi-admin';

import { CtbUiLocaleSync } from './content-type-builder/CtbUiLocaleSync';
import { HardcodedAdminLocalePatch } from './HardcodedAdminLocalePatch';

const DEFAULT_ADMIN_LOCALE = 'id';
const ADMIN_LANGUAGE_STORAGE_KEY = 'strapi-admin-language';
const PLUGIN_ID = 'edzero-locale';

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
  const user = useAuth('EDZero AdminLocaleInitializer', (state) => state.user);
  const dispatch = useDispatch();

  useLayoutEffect(() => {
    setPlugin(PLUGIN_ID);
  }, [setPlugin]);

  useLayoutEffect(() => {
    setPlugin(PLUGIN_ID);
    const stored = window.localStorage.getItem(ADMIN_LANGUAGE_STORAGE_KEY);
    const locale = stored ? normalizeAdminLocale(stored) : DEFAULT_ADMIN_LOCALE;
    document.documentElement.setAttribute('lang', locale);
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
      <HardcodedAdminLocalePatch />
    </>
  );
}
