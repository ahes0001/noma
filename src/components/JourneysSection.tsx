import { Journey } from "@/lib/journeys";
import { Dictionary } from "@/content/en";
import { INSTAGRAM } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { FadeIn } from "./FadeIn";
import { JourneyCard } from "./JourneyCard";
import { Button } from "./Button";

interface JourneysSectionProps {
  dict: Dictionary;
  locale: "en" | "ar";
  journeys: Journey[];
}

export function JourneysSection({ dict, locale, journeys }: JourneysSectionProps) {
  const hasJourneys = journeys.length > 0;

  return (
    <section id="journeys" className="bg-sky/20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn>
          <SectionHeading centered className="mb-12">
            {dict.journeys.title}
          </SectionHeading>
        </FadeIn>

        {hasJourneys ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {journeys.map((journey, i) => (
              <FadeIn key={journey.id} delay={i * 0.1}>
                <JourneyCard journey={journey} dict={dict} locale={locale} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <FadeIn>
            <div className="rounded-2xl bg-white/60 p-8 text-center">
              <h3 className="text-xl font-bold text-pine">
                {dict.journeys.emptyTitle}
              </h3>
              <p className="mt-2 text-pine/70">{dict.journeys.emptyText}</p>
              <div className="mt-6">
                <Button href={INSTAGRAM.url} variant="outline" external>
                  @{INSTAGRAM.handle}
                </Button>
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
