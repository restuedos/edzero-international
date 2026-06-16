import {
  getBalancedRowGridClass,
  getBalancedRowSizes,
  getBalancedRowWrapperStyle,
  getBalancedStackClass,
  type BalancedGridVariant,
} from "@/lib/layout/balanced-grid";
import { cn } from "@/lib/utils/cn";

interface BalancedGridProps {
  variant: BalancedGridVariant;
  items: React.ReactNode[];
  className?: string;
}

export function BalancedGrid({ variant, items, className }: BalancedGridProps) {
  const count = items.length;
  if (count === 0) return null;

  const rowSizes = getBalancedRowSizes(count, variant);
  const maxCols = Math.max(...rowSizes);
  let offset = 0;

  return (
    <div className={cn(getBalancedStackClass(variant), className)}>
      {rowSizes.map((rowSize, rowIndex) => {
        const rowChildren = items.slice(offset, offset + rowSize);
        offset += rowSize;
        const isPartialRow = rowSize < maxCols;

        if (isPartialRow) {
          return (
            <div
              key={rowIndex}
              className="mx-auto w-full"
              style={getBalancedRowWrapperStyle(rowSize, maxCols)}
            >
              <div className={getBalancedRowGridClass(rowSize, variant)}>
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
          <div key={rowIndex} className={getBalancedRowGridClass(rowSize, variant)}>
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
