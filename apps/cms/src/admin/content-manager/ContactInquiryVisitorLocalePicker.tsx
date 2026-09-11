import { useCallback, useMemo } from 'react';
import { useQueryParams } from '@strapi/admin/strapi-admin';
import { SingleSelect, SingleSelectOption } from '@strapi/design-system';
import { useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';

import {
  ALL_VISITOR_LOCALES,
  isContactInquiryModel,
  readVisitorLocaleFilter,
  VISITOR_LOCALE_OPTIONS,
  writeVisitorLocaleFilter,
} from './contact-inquiry-utils';

export function ContactInquiryVisitorLocalePicker() {
  const { formatMessage } = useIntl();
  const { slug: model } = useParams();
  const [{ query }, setQuery] = useQueryParams();

  const selectedLocale = useMemo(
    () => readVisitorLocaleFilter(query?.filters) ?? ALL_VISITOR_LOCALES,
    [query?.filters],
  );

  const handleChange = useCallback(
    (locale: string) => {
      setQuery(
        {
          page: 1,
          filters: writeVisitorLocaleFilter(query?.filters, locale),
        },
        'push',
      );
    },
    [query?.filters, setQuery],
  );

  if (!isContactInquiryModel(model)) {
    return null;
  }

  return (
    <SingleSelect
      size="S"
      aria-label={formatMessage({
        id: 'content-manager.content-types.api::contact-inquiries.contact-inquiry.visitorLocale',
        defaultMessage: 'Visitor locale',
      })}
      value={selectedLocale}
      // @ts-expect-error – Strapi design-system typing mismatch.
      onChange={(locale: string) => handleChange(locale)}
    >
      <SingleSelectOption value={ALL_VISITOR_LOCALES}>
        {formatMessage({
          id: 'edzero.contact-inquiry.all-locales',
          defaultMessage: 'All locales',
        })}
      </SingleSelectOption>
      {VISITOR_LOCALE_OPTIONS.map((locale) => (
        <SingleSelectOption key={locale.code} value={locale.code}>
          {locale.label}
        </SingleSelectOption>
      ))}
    </SingleSelect>
  );
}
