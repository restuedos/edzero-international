"use client";

import { useRef, useState } from "react";

export const DIALOG_EXIT_MS = 350;

export function useAnimatedDialog<T>(item: T | null, onClose: () => void) {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<T | null>(null);
  const [prevItem, setPrevItem] = useState<T | null>(item);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (item !== prevItem) {
    setPrevItem(item);

    if (item) {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      setActiveItem(item);
      setOpen(true);
    }
  }

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setOpen(true);
      return;
    }

    setOpen(false);
    onClose();
    exitTimerRef.current = setTimeout(() => {
      setActiveItem(null);
      exitTimerRef.current = null;
    }, DIALOG_EXIT_MS);
  };

  return { open, activeItem, handleOpenChange };
}
