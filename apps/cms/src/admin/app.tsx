import type { StrapiApp } from '@strapi/strapi/admin';

import './force-light-theme';
import './admin-overrides.css';
import { AdminLocaleInitializer } from './AdminLocaleInitializer';
import {
  LIST_VIEW_INJECT_COLUMN_HOOK,
  replaceIdColumnWithRowNumberHook,
} from './content-manager/list-view-row-number';
import {
  LIST_VIEW_INJECT_FILTERS_HOOK,
  localizeContactInquiryStatusFiltersHook,
} from './content-manager/contact-inquiry-status';
import { ContactInquiryReplyActions } from './content-manager/ContactInquiryReplyActions';
import { ContactInquiryVisitorLocalePicker } from './content-manager/ContactInquiryVisitorLocalePicker';
import { contactInquiryListViewColumnsHook } from './content-manager/contact-inquiry-list-view';
import { configureCKEditorPlugin } from './ckeditor-config';
import { localizeEnumerationColumnsHook } from './enumeration/list-view';
import { MemoizedLocalizedEnumerationInput } from './enumeration/LocalizedEnumerationInput';
import { enCustomTranslations } from './translations/en-custom';
import { idCustomTranslations } from './translations/id-custom';
import favicon from './extensions/favicon.png';
import authLogo from './extensions/logo-auth.png';
import menuLogo from './extensions/logo-menu.png';

const ADMIN_LANGUAGE_STORAGE_KEY = 'strapi-admin-language';
const DEFAULT_ADMIN_LOCALE = 'id';

const ijefRedLight = {
  primary100: '#fee2e2',
  primary200: '#fecaca',
  primary500: '#ef4444',
  primary600: '#dc2626',
  primary700: '#b91c1c',
  buttonPrimary500: '#dc2626',
  buttonPrimary600: '#b91c1c',
  buttonNeutral0: '#ffffff',
  neutral0: '#ffffff',
  neutral100: '#f8fafc',
  neutral150: '#f1f5f9',
  neutral200: '#e2e8f0',
  neutral800: '#1e293b',
  neutral900: '#0f172a',
};

const ijefRedDark = {
  primary100: '#450a0a',
  primary200: '#7f1d1d',
  primary500: '#f87171',
  primary600: '#ef4444',
  primary700: '#fca5a5',
  buttonPrimary500: '#ef4444',
  buttonPrimary600: '#dc2626',
  buttonNeutral0: '#ffffff',
};

export default {
  config: {
    locales: ['id', 'en'],
    auth: {
      logo: authLogo,
    },
    head: {
      favicon,
    },
    menu: {
      logo: menuLogo,
    },
    theme: {
      light: {
        colors: ijefRedLight,
      },
      dark: {
        colors: ijefRedDark,
      },
    },
    translations: {
      id: idCustomTranslations,
      en: enCustomTranslations,
    },
    tutorials: false,
    notifications: {
      releases: false,
    },
  },
  register(app: StrapiApp) {
    configureCKEditorPlugin();

    app.registerPlugin({
      id: 'ijef-locale',
      name: 'IJEF Locale',
      isReady: false,
      initializer: AdminLocaleInitializer,
    });
  },
  bootstrap(app: StrapiApp) {
    app.addFields({
      type: 'enumeration',
      Component: MemoizedLocalizedEnumerationInput,
    });

    app.registerHook(LIST_VIEW_INJECT_COLUMN_HOOK, replaceIdColumnWithRowNumberHook);
    app.registerHook(LIST_VIEW_INJECT_COLUMN_HOOK, contactInquiryListViewColumnsHook);
    app.registerHook(LIST_VIEW_INJECT_COLUMN_HOOK, localizeEnumerationColumnsHook);
    app.registerHook(LIST_VIEW_INJECT_FILTERS_HOOK, localizeContactInquiryStatusFiltersHook);

    const contentManager = app.getPlugin('content-manager');
    contentManager.injectComponent('listView', 'actions', {
      name: 'contact-inquiry-visitor-locale-filter',
      Component: ContactInquiryVisitorLocalePicker,
    });
    contentManager.injectComponent('editView', 'right-links', {
      name: 'contact-inquiry-reply-actions',
      Component: ContactInquiryReplyActions,
    });

    if (typeof window !== 'undefined') {
      window.localStorage.setItem('STRAPI_THEME', 'light');

      if (!window.localStorage.getItem(ADMIN_LANGUAGE_STORAGE_KEY)) {
        window.localStorage.setItem(ADMIN_LANGUAGE_STORAGE_KEY, DEFAULT_ADMIN_LOCALE);
      }
    }
  },
};
