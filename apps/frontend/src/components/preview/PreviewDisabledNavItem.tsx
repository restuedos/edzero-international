import { cn } from '@/lib/utils/cn';

interface PreviewDisabledNavItemProps {
  label: string;
  className?: string;
}

export function PreviewDisabledNavItem({ label, className }: PreviewDisabledNavItemProps) {
  return (
    <span
      aria-disabled="true"
      className={cn('cursor-not-allowed opacity-50', className)}
      title="Navigasi dinonaktifkan saat pratinjau"
    >
      {label}
    </span>
  );
}
