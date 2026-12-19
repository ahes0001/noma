import { Navbar } from "@/components/Navbar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { JourneysSection } from "@/components/JourneysSection";
import { BookingTabs } from "@/components/BookingTabs";
import { PhilosophySection } from "@/components/PhilosophySection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { SafetySection } from "@/components/SafetySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";
import { FinalCTASection } from "@/components/FinalCTASection";
import { GuidesSection } from "@/components/GuidesSection";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/lib/dictionary";
import { getHeroPhotos } from "@/lib/hero-photos";
import { getJourneys, type Journey } from "@/lib/journeys";
import { FEATURE_FLAGS } from "@/config/site";

export default async function HomePage() {
  const dict = getDictionary("en");
  const photos = await getHeroPhotos();
  const journeys = await loadJourneys();

  return (
    <>
      <JsonLd journeys={journeys} locale="en" />
      <Navbar dict={dict} locale="en" />

      <main className="flex-1">
        <HeroSection dict={dict} locale="en" photos={photos} />
        <JourneysSection dict={dict} locale="en" journeys={journeys} />
        <BookingTabs journeys={journeys} dict={dict} locale="en" />
        <PhilosophySection dict={dict} />
        <HowItWorksSection dict={dict} />

        <GuidesSection dict={dict} locale="en" />

        <SafetySection dict={dict} />
        {FEATURE_FLAGS.showTestimonials && <TestimonialsSection dict={dict} />}
        <FAQSection dict={dict} />
        <FinalCTASection dict={dict} locale="en" />
      </main>

      <Footer dict={dict} locale="en" />
      <FloatingWhatsApp dict={dict} locale="en" />
    </>
  );
}

async function loadJourneys(): Promise<Journey[]> {
  // getJourneys throws on live fetch/parse failure so ISR keeps the last good version.
  // When JOURNEYS_CSV_URL is empty it reads the sample CSV from disk.
  return getJourneys();
}
