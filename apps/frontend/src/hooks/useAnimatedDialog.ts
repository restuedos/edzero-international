"use client";

import { useEffect, useState } from "react";

export const DIALOG_EXIT_MS = 350;

/** Keeps the last item rendered while the dialog's exit animation runs. */
export function useAnimatedDialog<T>(item: T | null, onClose: () => void) {
  const [activeItem, setActiveItem] = useState<T | null>(item);
  const [open, setOpen] = useState(Boolean(item));
  const [prevItem, setPrevItem] = useState<T | null>(item);

  if (item !== prevItem) {
    setPrevItem(item);
    if (item) {
      setActiveItem(item);
      setOpen(true);
    }
  }

  // Drops the item after the exit animation; reopening cancels the timer
  useEffect(() => {
    if (open) return;
    const timer = setTimeout(() => setActiveItem(null), DIALOG_EXIT_MS);
    return () => clearTimeout(timer);
  }, [open]);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) onClose();
  };

  return { open, activeItem, handleOpenChange };
}
