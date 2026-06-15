import { CONTACT_INQUIRY_UID } from '../enumeration/keys';
import { LIST_VIEW_INJECT_COLUMN_HOOK } from './list-view-row-number';

export { LIST_VIEW_INJECT_COLUMN_HOOK };

type ListViewHeader = {
  name: string;
  label?: string | { id: string; defaultMessage: string };
  attribute?: { type: string };
  searchable?: boolean;
  sortable?: boolean;
};

type InjectColumnHookArgs = {
  displayedHeaders: ListViewHeader[];
  layout: Record<string, unknown>;
};

function isContactInquiryListView(displayedHeaders: ListViewHeader[], layout: Record<string, unknown>) {
  const uid =
    (layout as { contentType?: { uid?: string } }).contentType?.uid ??
    (layout as { uid?: string }).uid;

  if (uid === CONTACT_INQUIRY_UID) {
    return true;
  }

  return (
    displayedHeaders.some((header) => header.name === 'name') &&
    displayedHeaders.some((header) => header.name === 'email') &&
    displayedHeaders.some((header) => header.name === 'subject')
  );
}

export function contactInquiryListViewColumnsHook({
  displayedHeaders,
  layout,
}: InjectColumnHookArgs) {
  if (!isContactInquiryListView(displayedHeaders, layout)) {
    return { displayedHeaders, layout };
  }

  const withoutDocumentStatus = displayedHeaders.filter((header) => {
    if (header.name !== 'status') {
      return true;
    }

    return header.attribute?.type === 'enumeration';
  });

  if (withoutDocumentStatus.some((header) => header.name === 'inquiryStatus')) {
    return { displayedHeaders: withoutDocumentStatus, layout };
  }

  const inquiryStatusColumn: ListViewHeader = {
    name: 'inquiryStatus',
    label: {
      id: `content-manager.content-types.${CONTACT_INQUIRY_UID}.inquiryStatus`,
      defaultMessage: 'Status',
    },
    attribute: { type: 'enumeration' },
    searchable: true,
    sortable: true,
  };

  const phoneIndex = withoutDocumentStatus.findIndex((header) => header.name === 'phone');
  const insertAt = phoneIndex >= 0 ? phoneIndex + 1 : withoutDocumentStatus.length;

  return {
    displayedHeaders: [
      ...withoutDocumentStatus.slice(0, insertAt),
      inquiryStatusColumn,
      ...withoutDocumentStatus.slice(insertAt),
    ],
    layout,
  };
}
