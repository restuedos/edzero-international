import { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { useLocation } from 'react-router-dom';

/**
 * Content-Type Builder page titles use schema displayName (English) directly.
 * Sync the header title from intl keys (content type / component UID).
 */
export function CtbUiLocaleSync() {
  const { pathname } = useLocation();
  const intl = useIntl();

  useEffect(() => {
    if (!pathname.includes('/plugins/content-type-builder/')) {
      return;
    }

    const contentTypeMatch = pathname.match(/content-type-builder\/content-types\/([^/?]+)/);
    const componentMatch = pathname.match(
      /content-type-builder\/component-categories\/[^/]+\/([^/?]+)/,
    );
    const uid = contentTypeMatch?.[1] ?? componentMatch?.[1];

    const syncHeader = () => {
      if (uid) {
        const label = intl.formatMessage({ id: uid, defaultMessage: '' });
        if (label) {
          const header = document.getElementById('title');
          const titleNode =
            header?.querySelector('h1') ??
            header?.querySelector('span[class*="title"]') ??
            header?.querySelector('p');

          if (titleNode) {
            titleNode.textContent = label;
          }
        }
      }

      const categoryMatch = pathname.match(
        /content-type-builder\/component-categories\/([^/?]+)/,
      );
      const categoryKey = categoryMatch?.[1];

      if (categoryKey) {
        const categoryLabel = intl.formatMessage({
          id: categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1),
          defaultMessage: '',
        });

        if (categoryLabel) {
          document.querySelectorAll('nav a, nav button').forEach((node) => {
            if (node.textContent?.trim() === categoryKey || node.textContent?.trim() === 'Shared') {
              node.textContent = categoryLabel;
            }
          });
        }
      }
    };

    const timer = window.setTimeout(syncHeader, 0);
    return () => window.clearTimeout(timer);
  }, [intl, pathname]);

  return null;
}
