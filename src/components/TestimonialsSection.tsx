import Image from "next/image";
import { Dictionary } from "@/content/en";
import { INSTAGRAM } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { FadeIn } from "./FadeIn";
import { Button } from "./Button";

interface TestimonialsSectionProps {
  dict: Dictionary;
}

export function TestimonialsSection({ dict }: TestimonialsSectionProps) {
  return (
    <section className="bg-haze/20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn>
          <SectionHeading centered className="mb-12">
            {dict.testimonials.title}
          </SectionHeading>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-3">
          {dict.testimonials.items.map((item, i) => (
            <FadeIn key={`${item.name}-${i}`} delay={i * 0.1}>
              <blockquote className="flex h-full flex-col rounded-2xl bg-white/60 shadow-sm">
                <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
                  <Image
                    src={item.photo}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-lg leading-relaxed text-pine/90">
                    “{item.quote}”
                  </p>
                  <footer className="mt-6 text-sm text-pine/70">
                    <strong className="block text-pine">{item.name}</strong>
                    {item.journey}
                  </footer>
                </div>
              </blockquote>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center" delay={0.3}>
          <Button href={INSTAGRAM.url} variant="outline" external>
            {dict.testimonials.cta}
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
