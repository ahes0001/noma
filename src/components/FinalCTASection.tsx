import Image from "next/image";
import { Dictionary } from "@/content/en";
import { getWhatsAppUrl, WHATSAPP_MAIN } from "@/config/site";
import { Button } from "./Button";
import { FadeIn } from "./FadeIn";

interface FinalCTASectionProps {
  dict: Dictionary;
  locale: "en" | "ar";
}

export function FinalCTASection({ dict, locale }: FinalCTASectionProps) {
  return (
    <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden py-24 text-white">
      <Image
        src="/images/og-image.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-pine/60"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center md:px-6">
        <FadeIn>
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">
            {dict.finalCta.line}
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#journeys">{dict.finalCta.book}</Button>
            <Button
              href={getWhatsAppUrl(WHATSAPP_MAIN.number, locale)}
              variant="outline"
              external
            >
              {dict.finalCta.whatsapp}
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
