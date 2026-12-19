"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Dictionary } from "@/content/en";
import { SectionHeading } from "./SectionHeading";

interface HowItWorksSectionProps {
  dict: Dictionary;
}

export function HowItWorksSection({ dict }: HowItWorksSectionProps) {
  const steps = [
    dict.howItWorks.step1,
    dict.howItWorks.step2,
    dict.howItWorks.step3,
    dict.howItWorks.step4,
  ] as const;

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-moss py-24 text-white lg:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading centered className="mb-16 text-white">
            {dict.howItWorks.title}
          </SectionHeading>
        </motion.div>

        <div ref={ref} className="relative">
          {/* Desktop horizontal timeline */}
          <div className="hidden lg:block">
            <div className="relative grid grid-cols-4 gap-4">
              {/* Horizontal line */}
              <motion.div
                className="absolute top-5 start-0 h-px w-full origin-start bg-summit/60"
                initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />

              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  className="relative pt-14 text-center"
                  initial={
                    reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                  }
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion ? 0 : 0.2 + i * 0.2,
                  }}
                >
                  <span className="absolute start-1/2 top-0 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-summit bg-moss text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm text-white/90">{step.text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="lg:hidden">
            <div className="relative flex flex-col gap-8 ps-8">
              {/* Vertical line on the start side (left in LTR, right in RTL) */}
              <motion.div
                className="absolute bottom-2 start-4 top-2 w-px bg-summit/60"
                initial={reduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                style={{ transformOrigin: "top" }}
              />

              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  className="relative"
                  initial={
                    reduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }
                  }
                  animate={
                    isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion ? 0 : 0.2 + i * 0.2,
                  }}
                >
                  <span className="absolute start-4 top-0 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-summit bg-moss text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <div className="ps-8">
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="mt-1 text-sm text-white/90">{step.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
