"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { resolveMediaUrl } from "@/lib/api/client";
import type { PartnerItem } from "@/types";

interface PartnerCardProps {
  partner: PartnerItem;
}

export function PartnerCard({ partner }: PartnerCardProps) {
  const { t } = useI18n();
  const logoUrl = resolveMediaUrl(partner.logo);

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="group flex h-full w-full min-h-[140px] flex-col items-center justify-center rounded-[2rem] border border-border bg-card p-8 text-center transition-all hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg"
        >
          {logoUrl ? (
            <div className="relative h-16 w-full max-w-[180px]">
              <Image
                src={logoUrl}
                alt={partner.logo?.alternativeText || partner.name}
                fill
                className="object-contain"
                sizes="180px"
              />
            </div>
          ) : (
            <div className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-primary">
              {partner.name}
            </div>
          )}
          {partner.description ? (
            <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{partner.description}</p>
          ) : null}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-border bg-background p-8 shadow-2xl">
          {logoUrl ? (
            <div className="relative mx-auto h-20 w-full max-w-[220px]">
              <Image
                src={logoUrl}
                alt={partner.logo?.alternativeText || partner.name}
                fill
                className="object-contain"
                sizes="220px"
              />
            </div>
          ) : null}
          <Dialog.Title className="mt-4 font-display text-2xl font-bold">{partner.name}</Dialog.Title>
          {partner.description ? (
            <Dialog.Description className="mt-4 text-sm leading-7 text-muted-foreground">
              {partner.description}
            </Dialog.Description>
          ) : null}
          {partner.website && /^https?:\/\//i.test(partner.website) ? (
            <a
              href={partner.website}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              {t.common.visitWebsite}
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
