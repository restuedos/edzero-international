import { useMemo } from 'react';
import { useQueryParams, useTable } from '@strapi/admin/strapi-admin';
import { unstable_useContentManagerContext } from '@strapi/content-manager/strapi-admin';
import { Typography } from '@strapi/design-system';

type ListViewRowNumberCellProps = {
  documentId: string;
};

type TableRow = { documentId?: string };

export function ListViewRowNumberCell({ documentId }: ListViewRowNumberCellProps) {
  const { layout } = unstable_useContentManagerContext();
  const rows = useTable('ListViewRowNumberCell', (state) => state.rows as TableRow[], false);
  const [{ query }] = useQueryParams({
    page: '1',
    pageSize: layout.list.settings.pageSize.toString(),
  });

  const page = Number(query?.page ?? 1);
  const pageSize = Number(query?.pageSize ?? layout.list.settings.pageSize);

  const rowNumber = useMemo(() => {
    if (!documentId || !rows?.length) {
      return '-';
    }

    const index = rows.findIndex((row) => row.documentId === documentId);

    if (index < 0) {
      return '-';
    }

    return (page - 1) * pageSize + index + 1;
  }, [documentId, page, pageSize, rows]);

  return <Typography textColor="neutral800">{rowNumber}</Typography>;
}
