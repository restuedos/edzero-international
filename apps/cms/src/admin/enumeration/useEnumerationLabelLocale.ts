import { useIntl } from 'react-intl';
import { useQueryParams } from '@strapi/admin/strapi-admin';
import { unstable_useContentManagerContext } from '@strapi/content-manager/strapi-admin';

import {
  type EnumerationLocaleCode,
  getDocumentLocaleFromQuery,
  resolveEnumerationLabelLocale,
} from './labelConfig';

type EnumerationAttribute = {
  pluginOptions?: {
    i18n?: {
      localized?: boolean;
    };
  };
};

export function useEnumerationLabelLocale(
  attribute?: EnumerationAttribute | null,
  rowLocale?: string | null,
): EnumerationLocaleCode {
  const { locale: adminLocale } = useIntl();
  const [{ query }] = useQueryParams();
  const { contentType } = unstable_useContentManagerContext();

  const documentLocale = getDocumentLocaleFromQuery(query, adminLocale);

  return resolveEnumerationLabelLocale({
    contentType,
    attribute,
    adminLocale,
    documentLocale,
    rowLocale,
  });
}
