import { Journey } from "@/lib/journey-types";
import { Dictionary } from "@/content/en";
import { Button } from "./Button";
import { InstagramEmbed } from "./InstagramEmbed";

interface JourneyCardProps {
  journey: Journey;
  dict: Dictionary;
  locale: "en" | "ar";
}

export function JourneyCard({ journey, dict, locale }: JourneyCardProps) {
  const isAr = locale === "ar";
  const title = isAr ? journey.titleAr : journey.title;
  const location = isAr ? journey.locationAr : journey.location;
  const description = isAr ? journey.descriptionAr : journey.description;
  const activities = isAr ? journey.activitiesAr : journey.activities;

  const dateFormatter = new Intl.DateTimeFormat(isAr ? "ar-SA" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const start = dateFormatter.format(journey.startDate);
  const end = journey.endDate ? dateFormatter.format(journey.endDate) : null;
  const dateRange = end && end !== start ? `${start} – ${end}` : start;

  const nightsLabel =
    journey.nights === 0
      ? dict.journeys.dayTrip
      : isAr
        ? journey.nights === 1
          ? dict.journeys.nights_one
          : dict.journeys.nights_other.replace(
              "{{count}}",
              String(journey.nights)
            )
        : journey.nights === 1
          ? dict.journeys.nights_one
          : dict.journeys.nights_other.replace(
              "{{count}}",
              String(journey.nights)
            );

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="relative w-full">
        {journey.instagramEmbed ? (
          <InstagramEmbed url={journey.instagramEmbed} locale={locale} />
        ) : (
          <JourneyPlaceholder title={title} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-sm text-pine/70">
          <span className="rounded-full bg-sky/30 px-2.5 py-1 font-medium">
            {dateRange}
          </span>
          <span className="rounded-full bg-sand px-2.5 py-1">{nightsLabel}</span>
          <span className="rounded-full bg-moss/10 px-2.5 py-1 text-moss">
            {location}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-pine">{title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-pine/80">
          {description}
        </p>

        {activities.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {activities.map((activity) => (
              <span
                key={activity}
                className="rounded-full border border-pine/10 px-2.5 py-1 text-xs text-pine/70"
              >
                {activity}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 pt-2">
          <Button href={`#book/${journey.id}`}>{dict.journeys.bookNow}</Button>
        </div>
      </div>
    </article>
  );
}

function JourneyPlaceholder({ title }: { title: string }) {
  return (
    <div
      className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-moss p-6 text-center text-sand"
      style={{
        backgroundImage: "url('/images/pattern.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: 1,
      }}
    >
      <div className="absolute inset-0 bg-moss/80" />
      <span className="relative z-10 text-lg font-medium">{title}</span>
    </div>
  );
}
