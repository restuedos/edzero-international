'use client';

import { useI18n } from '@/components/i18n/I18nProvider';
import { cn } from '@/lib/utils/cn';

interface PreviewDisabledNavItemProps {
  label: string;
  className?: string;
}

export function PreviewDisabledNavItem({ label, className }: PreviewDisabledNavItemProps) {
  const { t } = useI18n();

  return (
    <span
      aria-disabled="true"
      className={cn('cursor-not-allowed opacity-50', className)}
      title={t.preview.navDisabled}
    >
      {label}
    </span>
  );
}
