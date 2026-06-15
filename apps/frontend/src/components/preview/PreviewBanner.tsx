'use client';

import { usePathname } from 'next/navigation';
import { useI18n } from '@/components/i18n/I18nProvider';

export function PreviewBanner() {
  const pathname = usePathname();
  const { t } = useI18n();
  const exitUrl = `/api/exit-preview?redirect=${encodeURIComponent(pathname)}`;

  const handleExit = () => {
    window.location.assign(exitUrl);
  };

  return (
    <div
      className="relative z-[10001] border-b border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
      data-preview-chrome="true"
    >
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <p>
          <span className="font-semibold">{t.preview.modeLabel}</span> {t.preview.description}
        </p>
        <button
          type="button"
          onClick={handleExit}
          className="shrink-0 cursor-pointer font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-950"
        >
          {t.preview.exit}
        </button>
      </div>
    </div>
  );
}
