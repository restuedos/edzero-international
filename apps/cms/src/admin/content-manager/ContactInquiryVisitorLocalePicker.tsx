import { useCallback, useEffect, useMemo } from 'react';
import { useQueryParams } from '@strapi/admin/strapi-admin';
import { SingleSelect, SingleSelectOption } from '@strapi/design-system';
import { useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';

import {
  DEFAULT_VISITOR_LOCALE,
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
    () => readVisitorLocaleFilter(query?.filters) ?? DEFAULT_VISITOR_LOCALE,
    [query?.filters],
  );

  const handleChange = useCallback(
    (locale: string, replace = false) => {
      setQuery(
        {
          page: 1,
          filters: writeVisitorLocaleFilter(query?.filters, locale),
        },
        'push',
        replace,
      );
    },
    [query?.filters, setQuery],
  );

  useEffect(() => {
    if (!isContactInquiryModel(model)) {
      return;
    }

    const currentLocale = readVisitorLocaleFilter(query?.filters);

    if (!currentLocale) {
      handleChange(DEFAULT_VISITOR_LOCALE, true);
    }
  }, [handleChange, model, query?.filters]);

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
      {VISITOR_LOCALE_OPTIONS.map((locale) => (
        <SingleSelectOption key={locale.code} value={locale.code}>
          {locale.label}
        </SingleSelectOption>
      ))}
    </SingleSelect>
  );
}
