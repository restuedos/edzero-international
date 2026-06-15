import { jsx } from 'react/jsx-runtime';

import { LocalizedEnumerationCell } from './LocalizedEnumerationCell';

type ListViewHeader = {
  name: string;
  label?: string | { id: string; defaultMessage: string };
  attribute?: { type: string };
  searchable?: boolean;
  sortable?: boolean;
  cellFormatter?: (row: Record<string, unknown>) => ReturnType<typeof jsx>;
};

type InjectColumnHookArgs = {
  displayedHeaders: ListViewHeader[];
  layout: Record<string, unknown>;
};

export function localizeEnumerationColumnsHook({
  displayedHeaders,
  layout,
}: InjectColumnHookArgs) {
  return {
    displayedHeaders: displayedHeaders.map((header) => {
      if (header.attribute?.type !== 'enumeration') {
        return header;
      }

      return {
        ...header,
        cellFormatter: (row) =>
          jsx(LocalizedEnumerationCell, {
            value: typeof row[header.name] === 'string' ? row[header.name] : null,
            attribute: header.name,
            rowLocale: typeof row.locale === 'string' ? row.locale : null,
          }),
      };
    }),
    layout,
  };
}
