"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useI18n } from "@/components/i18n/I18nProvider";

const DIALOG_EXIT_MS = 350;

export interface ServiceStep {
  step: string;
  label: string;
  title: string;
  description: string;
  detailTitle?: string;
  detailBody?: string;
  imageUrl: string;
  icon: LucideIcon;
}

interface ServiceStepModalProps {
  step: ServiceStep | null;
  onClose: () => void;
}

export function ServiceStepModal({ step, onClose }: ServiceStepModalProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<ServiceStep | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (step) {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      setActiveStep(step);
      setOpen(true);
    }
  }, [step]);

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
      setActiveStep(null);
      exitTimerRef.current = null;
    }, DIALOG_EXIT_MS);
  };

  if (!activeStep) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden p-0 [&>button]:right-5 [&>button]:top-5 [&>button]:z-20 [&>button]:rounded-full [&>button]:border [&>button]:border-border [&>button]:bg-background [&>button]:p-2 [&>button]:shadow-sm">
        <div
          className={
            activeStep.imageUrl ? "grid sm:grid-cols-[minmax(0,0.9fr)_1.1fr]" : "grid"
          }
        >
          {activeStep.imageUrl ? (
            <div className="relative min-h-[220px] bg-muted sm:min-h-full">
              <div className="absolute left-0 top-0 z-10 h-full w-3 bg-primary sm:w-4" />
              <Image
                src={activeStep.imageUrl}
                alt={activeStep.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            </div>
          ) : null}

          <div className="flex flex-col p-6 pr-14 pt-8 sm:p-8 sm:pr-16 sm:pt-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-white">
              <activeStep.icon className="h-4 w-4 text-red-300" />
              {activeStep.title}
            </div>

            <DialogTitle className="mt-6 text-left text-2xl font-bold">
              {activeStep.detailTitle ?? activeStep.title}
            </DialogTitle>
            <DialogDescription className="mt-4 text-left text-base leading-8 text-muted-foreground">
              {activeStep.detailBody ?? activeStep.description}
            </DialogDescription>

            <Link
              href="/services"
              className="group mt-8 inline-flex items-center gap-2 self-end text-sm font-semibold text-primary"
            >
              {t.common.learnMore}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
