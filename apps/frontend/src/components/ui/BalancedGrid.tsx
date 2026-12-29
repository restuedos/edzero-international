import {
  balancedRowSizesEqual,
  getBalancedRowGridClass,
  getBalancedRowSizes,
  getBalancedRowWrapperStyle,
  getBalancedStackClass,
  type BalancedGridBreakpoint,
  type BalancedGridVariant,
} from "@/lib/layout/balanced-grid";
import { cn } from "@/lib/utils/cn";

interface BalancedGridProps {
  variant: BalancedGridVariant;
  items: React.ReactNode[];
  className?: string;
}

function BalancedGridRows({
  breakpoint,
  className,
  items,
  rowSizes,
  variant,
}: {
  breakpoint: BalancedGridBreakpoint;
  className?: string;
  items: React.ReactNode[];
  rowSizes: number[];
  variant: BalancedGridVariant;
}) {
  const maxCols = Math.max(...rowSizes);

  return (
    <div className={cn(getBalancedStackClass(variant), className)}>
      {rowSizes.map((rowSize, rowIndex) => {
        const offset = rowSizes.slice(0, rowIndex).reduce((sum, size) => sum + size, 0);
        const rowChildren = items.slice(offset, offset + rowSize);
        const isPartialRow = rowSize < maxCols;

        if (isPartialRow) {
          return (
            <div
              key={rowIndex}
              className="mx-auto w-full"
              style={getBalancedRowWrapperStyle(rowSize, maxCols)}
            >
              <div className={getBalancedRowGridClass(rowSize, variant, breakpoint)}>
                {rowChildren.map((child, childIndex) => (
                  <div key={childIndex} className="h-full min-h-0">
                    {child}
                  </div>
                ))}
              </div>
            </div>
          );
        }

        return (
          <div key={rowIndex} className={getBalancedRowGridClass(rowSize, variant, breakpoint)}>
            {rowChildren.map((child, childIndex) => (
              <div key={childIndex} className="h-full min-h-0">
                {child}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function BalancedGrid({ variant, items, className }: BalancedGridProps) {
  const count = items.length;
  if (count === 0) return null;

  const desktopRowSizes = getBalancedRowSizes(count, variant, "desktop");
  const mobileRowSizes = getBalancedRowSizes(count, variant, "mobile");
  const useResponsiveLayouts = !balancedRowSizesEqual(desktopRowSizes, mobileRowSizes);

  if (!useResponsiveLayouts) {
    return (
      <BalancedGridRows
        breakpoint="desktop"
        className={className}
        items={items}
        rowSizes={desktopRowSizes}
        variant={variant}
      />
    );
  }

  return (
    <>
      <BalancedGridRows
        breakpoint="mobile"
        className={cn(className, "md:hidden")}
        items={items}
        rowSizes={mobileRowSizes}
        variant={variant}
      />
      <BalancedGridRows
        breakpoint="desktop"
        className={cn(className, "hidden md:block")}
        items={items}
        rowSizes={desktopRowSizes}
        variant={variant}
      />
    </>
  );
}
