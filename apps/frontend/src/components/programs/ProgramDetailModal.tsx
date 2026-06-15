"use client";

import Image from "next/image";
import Link from "next/link";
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
import { useAnimatedDialog } from "@/hooks/useAnimatedDialog";
import { resolveMediaUrl } from "@/lib/api/client";
import { sanitizeRichTextHtml } from "@/lib/sanitize-html";
import type { ProgramItem } from "@/types";

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export function ProgramDetailModal({ program, onClose }: ProgramDetailModalProps) {
  const { t } = useI18n();
  const { open, activeItem: activeProgram, handleOpenChange } = useAnimatedDialog(program, onClose);

  if (!activeProgram) {
    return null;
  }

  const imageUrl = resolveMediaUrl(activeProgram.coverImage ?? activeProgram.thumbnail);
  const sanitizedContent = activeProgram.content
    ? sanitizeRichTextHtml(activeProgram.content)
    : "";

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
          {sanitizedContent ? (
            <div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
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
