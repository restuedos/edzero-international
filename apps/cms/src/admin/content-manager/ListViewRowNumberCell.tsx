import { useEffect, useMemo, useState } from 'react';
import { useFetchClient, useQueryParams } from '@strapi/admin/strapi-admin';
import { buildValidParams, unstable_useContentManagerContext } from '@strapi/content-manager/strapi-admin';
import { Typography } from '@strapi/design-system';

type ListRow = { documentId?: string };

const listDataCache = new Map<string, ListRow[]>();
const listPromiseCache = new Map<string, Promise<ListRow[]>>();

function fetchListRows(
  get: ReturnType<typeof useFetchClient>['get'],
  slug: string,
  params: Record<string, unknown>,
): Promise<ListRow[]> {
  const key = `${slug}:${JSON.stringify(params)}`;

  if (listDataCache.has(key)) {
    return Promise.resolve(listDataCache.get(key)!);
  }

  if (!listPromiseCache.has(key)) {
    listPromiseCache.set(
      key,
      get(`/content-manager/collection-types/${slug}`, { params })
        .then((response) => {
          const results = (response.data?.results ?? []) as ListRow[];
          listDataCache.set(key, results);
          listPromiseCache.delete(key);
          return results;
        })
        .catch((error) => {
          listPromiseCache.delete(key);
          throw error;
        }),
    );
  }

  return listPromiseCache.get(key)!;
}

function useListViewResults() {
  const { slug } = unstable_useContentManagerContext();
  const [{ query }] = useQueryParams();
  const { get } = useFetchClient();
  const params = useMemo(() => buildValidParams(query), [query]);
  const cacheKey = `${slug}:${JSON.stringify(params)}`;

  const [results, setResults] = useState<ListRow[] | null>(() => listDataCache.get(cacheKey) ?? null);

  useEffect(() => {
    let cancelled = false;

    fetchListRows(get, slug, params)
      .then((rows) => {
        if (!cancelled) {
          setResults(rows);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResults([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [cacheKey, get, slug, params]);

  const page = Number(params.page ?? 1);
  const pageSize = Number(params.pageSize ?? 10);

  return { results, page, pageSize };
}

type ListViewRowNumberCellProps = {
  documentId: string;
};

export function ListViewRowNumberCell({ documentId }: ListViewRowNumberCellProps) {
  const { results, page, pageSize } = useListViewResults();

  const rowNumber = useMemo(() => {
    if (!documentId || !results) {
      return '-';
    }

    const index = results.findIndex((row) => row.documentId === documentId);

    if (index < 0) {
      return '-';
    }

    return (page - 1) * pageSize + index + 1;
  }, [documentId, page, pageSize, results]);

  return <Typography textColor="neutral800">{rowNumber}</Typography>;
}
