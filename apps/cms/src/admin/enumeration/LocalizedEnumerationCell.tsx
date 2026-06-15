import { Typography } from '@strapi/design-system';
import { useQueryParams } from '@strapi/admin/strapi-admin';
import { useIntl } from 'react-intl';
import { unstable_useContentManagerContext } from '@strapi/content-manager/strapi-admin';

import {
  getDocumentLocaleFromQuery,
  resolveEnumerationLabel,
  resolveEnumerationLabelLocale,
} from './labelConfig';

type LocalizedEnumerationCellProps = {
  value?: string | null;
  attribute: string;
  rowLocale?: string | null;
};

export function LocalizedEnumerationCell({
  value,
  attribute,
  rowLocale,
}: LocalizedEnumerationCellProps) {
  const { locale: adminLocale } = useIntl();
  const [{ query }] = useQueryParams();
  const { model, contentType } = unstable_useContentManagerContext();
  const documentLocale = getDocumentLocaleFromQuery(query, adminLocale);

  if (!value) {
    return <Typography textColor="neutral600">-</Typography>;
  }

  const labelLocale = resolveEnumerationLabelLocale({
    contentType,
    attribute: contentType?.attributes?.[attribute],
    adminLocale,
    documentLocale,
    rowLocale,
  });

  const label = resolveEnumerationLabel(model, attribute, value, labelLocale);

  return <Typography textColor="neutral800">{label}</Typography>;
}
