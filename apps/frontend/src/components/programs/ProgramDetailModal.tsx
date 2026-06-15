"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { resolveMediaUrl } from "@/lib/api/client";
import type { ProgramItem } from "@/types";

const DIALOG_EXIT_MS = 350;

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export function ProgramDetailModal({ program, onClose }: ProgramDetailModalProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (program) {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      setActiveProgram(program);
      setOpen(true);
    }
  }, [program]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setOpen(true);
      return;
    }

    setOpen(false);
    onClose();
    exitTimerRef.current = setTimeout(() => {
      setActiveProgram(null);
      exitTimerRef.current = null;
    }, DIALOG_EXIT_MS);
  };

  if (!activeProgram) {
    return null;
  }

  const imageUrl = resolveMediaUrl(activeProgram.coverImage ?? activeProgram.thumbnail);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        {imageUrl ? (
          <div className="relative -mx-6 -mt-6 mb-2 aspect-[16/9] overflow-hidden rounded-t-2xl bg-muted sm:aspect-[21/9]">
            <Image
              src={imageUrl}
              alt={activeProgram.title}
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
        ) : null}

        <DialogHeader>
          <Badge>{activeProgram.category}</Badge>
          <DialogTitle className="mt-3">{activeProgram.title}</DialogTitle>
          {activeProgram.excerpt ? (
            <DialogDescription>{activeProgram.excerpt}</DialogDescription>
          ) : null}
        </DialogHeader>

        <div className="prose prose-neutral max-w-none text-sm leading-7 text-muted-foreground">
          {activeProgram.content ? (
            <div dangerouslySetInnerHTML={{ __html: activeProgram.content }} />
          ) : (
            <p>
              {t.program.noContent} {activeProgram.title}.
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild>
            <Link href="/contact">{t.program.consult}</Link>
          </Button>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            {t.common.close}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
