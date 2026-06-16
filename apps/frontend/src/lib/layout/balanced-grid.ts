import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/cn";

export type BalancedGridVariant = "text" | "compact" | "stats";
export type BalancedGridBreakpoint = "mobile" | "desktop";

/** Pair items into rows of two on small screens (e.g. 7 → [2, 2, 2, 1]). */
function getMobileBalancedRowSizes(count: number): number[] {
  if (count <= 0) return [];
  if (count === 1) return [1];

  const rows: number[] = [];
  let remaining = count;

  while (remaining > 0) {
    if (remaining === 1) {
      rows.push(1);
      break;
    }

    rows.push(2);
    remaining -= 2;
  }

  return rows;
}

/** Row sizes for a given item count (e.g. 5 → [3, 2]). */
export function getBalancedRowSizes(
  count: number,
  variant: BalancedGridVariant,
  breakpoint: BalancedGridBreakpoint = "desktop",
): number[] {
  if (breakpoint === "mobile") {
    return getMobileBalancedRowSizes(count);
  }

  if (count <= 0) return [];
  if (count === 1) return [1];
  if (count === 2) return [2];
  if (count === 3) return [3];
  if (count === 4) return variant === "text" ? [2, 2] : [4];
  if (count === 5) return [3, 2];
  if (count === 6) return [3, 3];
  if (count === 7) return [4, 3];
  if (count === 8) return [4, 4];
  if (count === 9) return [3, 3, 3];

  const rows: number[] = [];
  let remaining = count;

  while (remaining > 0) {
    if (remaining === 5) {
      rows.push(3, 2);
      break;
    }
    if (remaining === 6) {
      rows.push(3, 3);
      break;
    }
    if (remaining === 7) {
      rows.push(4, 3);
      break;
    }
    if (remaining >= 4) {
      rows.push(4);
      remaining -= 4;
    } else {
      rows.push(remaining);
      remaining = 0;
    }
  }

  return rows;
}

export function balancedRowSizesEqual(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((size, index) => size === b[index]);
}

const ROW_GRID_CLASSES: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

export function getBalancedRowGridClass(
  cols: number,
  variant: BalancedGridVariant,
  breakpoint: BalancedGridBreakpoint = "desktop",
): string {
  const gap = variant === "stats" ? "gap-6" : variant === "text" ? "gap-4" : "gap-3";

  if (breakpoint === "mobile") {
    if (cols === 1) {
      return cn(
        "grid w-full grid-cols-1",
        gap,
        variant === "text" && "mx-auto max-w-lg",
      );
    }

    return cn("grid w-full grid-cols-2", gap);
  }

  const base = cn("grid w-full", ROW_GRID_CLASSES[cols] ?? ROW_GRID_CLASSES[4], gap);

  if (variant === "text" && cols === 1) {
    return cn(base, "max-w-lg mx-auto");
  }

  if (variant === "text" && cols === 3) {
    return cn("grid w-full grid-cols-1 md:grid-cols-3", gap);
  }

  if (variant === "text" && cols === 2) {
    return cn("grid w-full grid-cols-1 sm:grid-cols-2", gap);
  }

  return base;
}

export function getBalancedRowWrapperStyle(
  rowSize: number,
  maxCols: number,
): CSSProperties | undefined {
  if (rowSize >= maxCols) return undefined;
  return { maxWidth: `${(rowSize / maxCols) * 100}%` };
}

export function getBalancedStackClass(variant: BalancedGridVariant): string {
  if (variant === "stats") return "space-y-6";
  if (variant === "text") return "space-y-4";
  return "space-y-3";
}
