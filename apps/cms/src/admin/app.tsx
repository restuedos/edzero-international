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
import { applyAdminDocumentBranding } from './applyAdminDocumentBranding';

const ADMIN_LANGUAGE_STORAGE_KEY = 'strapi-admin-language';
const DEFAULT_ADMIN_LOCALE = 'id';

/* Logo palette: primary #e00000, deep #c00000, ink #0a0a0a, silver neutrals */
const edzeroRedLight = {
  primary100: '#ffe5e5',
  primary200: '#ffb3b3',
  primary500: '#e00000',
  primary600: '#c00000',
  primary700: '#a00000',
  buttonPrimary500: '#e00000',
  buttonPrimary600: '#c00000',
  buttonNeutral0: '#ffffff',
  neutral0: '#ffffff',
  neutral100: '#f5f5f5',
  neutral150: '#ebebeb',
  neutral200: '#e5e5e5',
  neutral800: '#2a2a2a',
  neutral900: '#0a0a0a',
};

const edzeroRedDark = {
  primary100: '#3d0000',
  primary200: '#6b0000',
  primary500: '#ff8a8a',
  primary600: '#e00000',
  primary700: '#ffb3b3',
  buttonPrimary500: '#e00000',
  buttonPrimary600: '#c00000',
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
        colors: edzeroRedLight,
      },
      dark: {
        colors: edzeroRedDark,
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
    applyAdminDocumentBranding(favicon);

    app.registerPlugin({
      id: 'edzero-locale',
      name: 'EDZero Locale',
      isReady: false,
      initializer: AdminLocaleInitializer,
    });
  },
  bootstrap(app: StrapiApp) {
    applyAdminDocumentBranding(favicon);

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
