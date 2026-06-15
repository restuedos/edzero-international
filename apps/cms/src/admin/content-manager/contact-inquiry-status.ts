import type { InjectableListViewFilter } from '@strapi/content-manager/strapi-admin';

import { CONTACT_INQUIRY_UID, getEnumerationTranslationId } from '../enumeration/keys';

export const LIST_VIEW_INJECT_FILTERS_HOOK = 'Admin/CM/pages/ListView/inject-in-filters';

type InjectFiltersHookArgs = {
  displayedFilters: InjectableListViewFilter[];
  layout: Record<string, unknown>;
};

export function localizeContactInquiryStatusFiltersHook({
  displayedFilters,
  layout,
}: InjectFiltersHookArgs) {
  return {
    displayedFilters: displayedFilters.map((filter) => {
      if (filter.name !== 'inquiryStatus' || filter.type !== 'enumeration' || !filter.options?.length) {
        return filter;
      }

      return {
        ...filter,
        options: filter.options.map((option) => ({
          ...option,
          label: {
            id: getEnumerationTranslationId(CONTACT_INQUIRY_UID, 'inquiryStatus', option.value),
            defaultMessage: option.label ?? option.value,
          },
        })),
      };
    }),
    layout,
  };
}
