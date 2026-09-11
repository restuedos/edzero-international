import { jsx } from 'react/jsx-runtime';

import { ListViewRowNumberCell } from './ListViewRowNumberCell';

export const LIST_VIEW_INJECT_COLUMN_HOOK = 'Admin/CM/pages/ListView/inject-column-in-table';

type ListViewHeader = {
  name: string;
  label?: string | { id: string; defaultMessage: string };
  attribute?: { type: string };
  searchable?: boolean;
  sortable?: boolean;
  cellFormatter?: (row: { documentId?: string }) => ReturnType<typeof jsx>;
};

type InjectColumnHookArgs = {
  displayedHeaders: ListViewHeader[];
  layout: Record<string, unknown>;
};

export function replaceIdColumnWithRowNumberHook({ displayedHeaders, layout }: InjectColumnHookArgs) {
  const withoutId = displayedHeaders.filter(
    (header) => header.name !== 'id' && header.name !== 'edzeroRowNumber',
  );

  const rowNumberColumn: ListViewHeader = {
    attribute: { type: 'integer' },
    name: 'edzeroRowNumber',
    label: {
      id: 'edzero.content-manager.list.row-number',
      defaultMessage: 'No',
    },
    searchable: false,
    sortable: false,
    cellFormatter: (row) =>
      jsx(ListViewRowNumberCell, { documentId: row.documentId ?? '' }),
  };

  const hadId = displayedHeaders.some((header) => header.name === 'id');

  return {
    displayedHeaders: hadId ? [rowNumberColumn, ...withoutId] : [rowNumberColumn, ...displayedHeaders],
    layout,
  };
}
