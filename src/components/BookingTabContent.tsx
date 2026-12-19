"use client";

import { useEffect, useRef, useState } from "react";
import { Journey, getEmbeddedFormUrl } from "@/lib/journey-types";
import { Dictionary } from "@/content/en";
import { INSTAGRAM } from "@/config/site";

interface BookingTabContentProps {
  journey: Journey;
  dict: Dictionary;
  locale: "en" | "ar";
}

export function BookingTabContent({
  journey,
  dict,
  locale,
}: BookingTabContentProps) {
  const isAr = locale === "ar";
  const title = isAr ? journey.titleAr : journey.title;
  const location = isAr ? journey.locationAr : journey.location;
  const activities = isAr ? journey.activitiesAr : journey.activities;

  const dateFormatter = new Intl.DateTimeFormat(isAr ? "ar-SA" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const start = dateFormatter.format(journey.startDate);
  const end = journey.endDate ? dateFormatter.format(journey.endDate) : null;
  const dateRange = end && end !== start ? `${start} – ${end}` : start;

  const embeddedUrl = getEmbeddedFormUrl(journey.formUrl);

  const nightsLabel =
    journey.nights === 0
      ? dict.journeys.dayTrip
      : isAr
        ? journey.nights === 1
          ? dict.journeys.nights_one
          : dict.journeys.nights_other.replace("{{count}}", String(journey.nights))
        : journey.nights === 1
          ? dict.journeys.nights_one
          : dict.journeys.nights_other.replace("{{count}}", String(journey.nights));

  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100% 0px 100% 0px", threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="rounded-2xl border border-pine/10 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap gap-2 text-sm text-pine/70">
        <span className="rounded-full bg-sky/30 px-2.5 py-1 font-medium">
          {dateRange}
        </span>
        <span className="rounded-full bg-sand px-2.5 py-1">{nightsLabel}</span>
        <span className="rounded-full bg-moss/10 px-2.5 py-1 text-moss">
          {location}
        </span>
        {activities.map((activity) => (
          <span
            key={activity}
            className="rounded-full border border-pine/10 px-2.5 py-1 text-xs text-pine/70"
          >
            {activity}
          </span>
        ))}
      </div>

      <h3 className="mb-4 text-2xl font-bold text-pine">{title}</h3>

      {embeddedUrl ? (
        <div
          ref={containerRef}
          className="relative min-h-[1600px] overflow-hidden rounded-xl border border-pine/10 md:min-h-[1300px]"
        >
          {inView ? (
            <iframe
              src={embeddedUrl}
              title={dict.booking.iframeTitle}
              loading="lazy"
              className="h-[1600px] w-full md:h-[1300px]"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-pine/5">
              <span className="text-sm text-pine/60">{dict.booking.loadingForm}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-xl bg-moss/10 p-8 text-center">
          <p className="text-lg font-medium text-pine">
            {dict.booking.notOpenYet}
          </p>
          <a
            href={INSTAGRAM.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-moss underline"
          >
            {dict.booking.followInstagram}
          </a>
        </div>
      )}
    </div>
  );
}
