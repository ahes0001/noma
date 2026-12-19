import { Dictionary } from "@/content/en";
import { Button } from "./Button";
import { HeroSlideshow } from "./HeroSlideshow";
import { getWhatsAppUrl, WHATSAPP_MAIN } from "@/config/site";

interface HeroSectionProps {
  dict: Dictionary;
  locale: "en" | "ar";
  photos: string[];
}

export function HeroSection({ dict, locale, photos }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-4 py-32 text-white"
    >
      <HeroSlideshow photos={photos} />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
          {dict.hero.headline}
        </h1>
        <p className="mt-6 text-lg text-white/90 md:text-xl lg:text-2xl">
          {dict.hero.subline}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="#journeys">{dict.hero.ctaPrimary}</Button>
          <Button
            href={getWhatsAppUrl(WHATSAPP_MAIN.number, locale)}
            variant="outline"
            external
          >
            {dict.hero.ctaSecondary}
          </Button>
        </div>
        <p className="mt-6 text-sm text-white/80">{dict.hero.trustLine}</p>
      </div>
    </section>
  );
}
