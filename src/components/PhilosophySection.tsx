import { Dictionary } from "@/content/en";
import { SectionHeading } from "./SectionHeading";
import { FadeIn } from "./FadeIn";

interface PhilosophySectionProps {
  dict: Dictionary;
}

export function PhilosophySection({ dict }: PhilosophySectionProps) {
  const letters = [
    { key: "letterN", letter: "N" },
    { key: "letterO", letter: "O" },
    { key: "letterM", letter: "M" },
    { key: "letterA", letter: "A" },
  ] as const;

  return (
    <section id="about" className="relative overflow-hidden bg-sand py-24 lg:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <FadeIn>
          <SectionHeading centered className="mb-4">
            {dict.philosophy.title}
          </SectionHeading>
          <p className="mx-auto max-w-2xl text-center text-lg text-pine/80">
            {dict.philosophy.opening}
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {letters.map(({ key, letter }, i) => {
            const item = dict.philosophy[key];
            return (
              <FadeIn key={key} delay={i * 0.1}>
                <div className="rounded-2xl bg-white/50 p-6 text-center shadow-sm">
                  <span className="text-4xl font-bold text-glow">{letter}</span>
                  <h3 className="mt-3 text-xl font-bold text-pine">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pine/70">
                    {item.text}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn className="mt-16">
          <blockquote className="mx-auto max-w-3xl rounded-3xl bg-ridge p-8 text-center text-white md:p-12">
            <p className="text-xl font-medium leading-relaxed md:text-2xl">
              “{dict.philosophy.pullQuote}”
            </p>
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
