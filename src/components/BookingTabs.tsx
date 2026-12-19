"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Journey } from "@/lib/journey-types";
import { Dictionary } from "@/content/en";
import { INSTAGRAM } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { FadeIn } from "./FadeIn";
import { BookingTabContent } from "./BookingTabContent";

interface BookingTabsProps {
  journeys: Journey[];
  dict: Dictionary;
  locale: "en" | "ar";
}

export function BookingTabs({ journeys, dict, locale }: BookingTabsProps) {
  const isAr = locale === "ar";
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(journeys[0]?.id || "");
  const tabsRef = useRef<HTMLDivElement>(null);

  const updateHash = useCallback((id: string) => {
    if (typeof window === "undefined") return;
    const newHash = id ? `#book/${id}` : "";
    if (window.location.hash !== newHash) {
      window.history.replaceState(null, "", newHash || window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#book\/(.+)$/);
      const id = match?.[1];
      if (id && journeys.some((j) => j.id === id)) {
        setSelectedId(id);
      } else if (journeys.length > 0 && !selectedId) {
        setSelectedId(journeys[0].id);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [journeys, selectedId]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    updateHash(id);
  };

  const selectedJourney = journeys.find((j) => j.id === selectedId);

  if (journeys.length === 0) {
    return (
      <section id="book" className="bg-sand py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <SectionHeading>{dict.booking.title}</SectionHeading>
          <p className="mt-4 text-pine/70">{dict.journeys.emptyText}</p>
          <a
            href={INSTAGRAM.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-moss underline"
          >
            @{INSTAGRAM.handle}
          </a>
        </div>
      </section>
    );
  }

  const dateFormatter = new Intl.DateTimeFormat(isAr ? "ar-SA" : "en-GB", {
    day: "numeric",
    month: "short",
  });

  return (
    <section id="book" className="bg-sand py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn>
          <SectionHeading centered className="mb-8">
            {dict.booking.title}
          </SectionHeading>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div
            ref={tabsRef}
            role="tablist"
            aria-label={dict.booking.title}
            className="flex gap-2 overflow-x-auto pb-3"
          >
            {journeys.map((journey, index) => {
              const selected = selectedId === journey.id;
              const label = `${
                isAr ? journey.titleAr : journey.title
              } · ${dateFormatter.format(journey.startDate)}`;
              return (
                <button
                  key={journey.id}
                  type="button"
                  role="tab"
                  id={`book-tab-${journey.id}`}
                  data-tab-id={journey.id}
                  aria-selected={selected}
                  aria-controls={`book-panel-${journey.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleSelect(journey.id)}
                  onKeyDown={(e) => {
                    let next = index;
                    if (e.key === "ArrowRight") next = Math.min(index + 1, journeys.length - 1);
                    else if (e.key === "ArrowLeft") next = Math.max(index - 1, 0);
                    else if (e.key === "Home") next = 0;
                    else if (e.key === "End") next = journeys.length - 1;
                    else return;
                    e.preventDefault();
                    const nextId = journeys[next].id;
                    handleSelect(nextId);
                    const btn = tabsRef.current?.querySelector(
                      `[data-tab-id="${nextId}"]`
                    ) as HTMLElement | null;
                    btn?.focus();
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow ${
                    selected
                      ? "bg-glow text-pine"
                      : "bg-white/60 text-pine hover:bg-white"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          {selectedJourney && (
            <motion.div
              key={selectedJourney.id}
              id={`book-panel-${selectedJourney.id}`}
              role="tabpanel"
              aria-labelledby={`book-tab-${selectedJourney.id}`}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="mt-8"
            >
              <BookingTabContent
                journey={selectedJourney}
                dict={dict}
                locale={locale}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
