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
import { resolveMediaUrl } from "@/lib/api/client";
import type { ProgramItem } from "@/types";

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export function ProgramDetailModal({ program, onClose }: ProgramDetailModalProps) {
  const { t } = useI18n();
  const imageUrl = resolveMediaUrl(program?.coverImage ?? program?.thumbnail);

  return (
    <Dialog open={Boolean(program)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        {program ? (
          <>
            {imageUrl ? (
              <div className="relative -mx-6 -mt-6 mb-2 aspect-[16/9] overflow-hidden rounded-t-2xl bg-muted sm:aspect-[21/9]">
                <Image
                  src={imageUrl}
                  alt={program.title}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 672px"
                />
              </div>
            ) : null}

            <DialogHeader>
              <Badge>{program.category}</Badge>
              <DialogTitle className="mt-3">{program.title}</DialogTitle>
              {program.excerpt ? <DialogDescription>{program.excerpt}</DialogDescription> : null}
            </DialogHeader>

            <div className="prose prose-neutral max-w-none text-sm leading-7 text-muted-foreground">
              {program.content ? (
                <div dangerouslySetInnerHTML={{ __html: program.content }} />
              ) : (
                <p>
                  {t.program.noContent} {program.title}.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild>
                <Link href="/contact">{t.program.consult}</Link>
              </Button>
              <Button variant="outline" onClick={onClose}>{t.common.close}</Button>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
