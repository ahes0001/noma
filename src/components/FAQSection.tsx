import { Dictionary } from "@/content/en";
import { SectionHeading } from "./SectionHeading";
import { FadeIn } from "./FadeIn";
import { Accordion } from "./Accordion";

interface FAQSectionProps {
  dict: Dictionary;
}

export function FAQSection({ dict }: FAQSectionProps) {
  const items = dict.faq.items.map((item, i) => ({
    id: `faq-${i}`,
    question: item.q,
    answer: item.a,
  }));

  return (
    <section id="faq" className="bg-sand py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <FadeIn>
          <SectionHeading centered className="mb-12">
            {dict.faq.title}
          </SectionHeading>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Accordion items={items} />
        </FadeIn>
      </div>
    </section>
  );
}
