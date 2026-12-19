"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Dictionary } from "@/content/en";
import { SectionHeading } from "./SectionHeading";
import { FadeIn } from "./FadeIn";
import { useUIState } from "./UIStateProvider";

interface GuidesSectionProps {
  dict: Dictionary;
  locale: "en" | "ar";
}

export function GuidesSection({ dict, locale }: GuidesSectionProps) {
  const guides = [
    { key: "nidaa", data: dict.guides.nidaa },
    { key: "eyad", data: dict.guides.eyad },
    { key: "duaa", data: dict.guides.duaa },
  ] as const;

  const [lightbox, setLightbox] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { setLightboxOpen } = useUIState();

  useEffect(() => {
    setLightboxOpen(!!lightbox);
  }, [lightbox, setLightboxOpen]);

  const openLightbox = useCallback((photo: string, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setLightbox(photo);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  useEffect(() => {
    if (lightbox) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      lastTriggerRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === "Tab") {
        const focusable = closeButtonRef.current;
        if (!focusable) return;
        e.preventDefault();
        focusable.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, closeLightbox]);

  return (
    <section id="guides" className="bg-moss/10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn>
          <SectionHeading centered className="mb-12">
            {dict.guides.title}
          </SectionHeading>
        </FadeIn>

        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {guides.map(({ key, data }, i) => (
            <FadeIn key={key} delay={i * 0.1}>
              <GuideCard
                data={data}
                locale={locale}
                onOpen={(trigger) => openLightbox(data.photo, trigger)}
              />
            </FadeIn>
          ))}
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:hidden">
          {guides.map(({ key, data }) => (
            <div key={key} className="w-[85vw] shrink-0 snap-center">
              <GuideCard
                data={data}
                locale={locale}
                onOpen={(trigger) => openLightbox(data.photo, trigger)}
              />
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-pine/95 p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={locale === "en" ? "Guide photo" : "صورة المرشد"}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              className="absolute end-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label={locale === "en" ? "Close" : "إغلاق"}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="relative max-h-[85vh] w-full max-w-4xl">
              <Image
                src={lightbox}
                alt=""
                width={714}
                height={894}
                className="h-auto max-h-[85vh] w-auto"
                sizes="100vw"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function GuideCard({
  data,
  locale,
  onOpen,
}: {
  data: { name: string; role: string; photo: string; alt: string };
  locale: "en" | "ar";
  onOpen: (trigger: HTMLButtonElement) => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => onOpen(buttonRef.current!)}
      className="group block w-full text-start"
      aria-label={
        locale === "en" ? `Open ${data.name} profile` : `فتح ملف ${data.name}`
      }
    >
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow group-hover:shadow-md">
        <Image
          src={data.photo}
          alt={data.alt}
          width={714}
          height={894}
          className="h-auto w-full"
          sizes="(max-width: 768px) 85vw, 33vw"
        />
      </div>
      <div className="mt-4 text-center">
        <h3 className="text-lg font-bold text-pine">{data.name}</h3>
        <p className="text-sm text-pine/70">{data.role}</p>
      </div>
    </button>
  );
}
