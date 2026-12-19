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

export default async function HomePageAr() {
  const dict = getDictionary("ar");
  const photos = await getHeroPhotos();
  const journeys = await loadJourneys();

  return (
    <>
      <JsonLd journeys={journeys} locale="ar" />
      <Navbar dict={dict} locale="ar" />

      <main className="flex-1">
        <HeroSection dict={dict} locale="ar" photos={photos} />
        <JourneysSection dict={dict} locale="ar" journeys={journeys} />
        <BookingTabs journeys={journeys} dict={dict} locale="ar" />
        <PhilosophySection dict={dict} />
        <HowItWorksSection dict={dict} />

        <GuidesSection dict={dict} locale="ar" />

        <SafetySection dict={dict} />
        {FEATURE_FLAGS.showTestimonials && <TestimonialsSection dict={dict} />}
        <FAQSection dict={dict} />
        <FinalCTASection dict={dict} locale="ar" />
      </main>

      <Footer dict={dict} locale="ar" />
      <FloatingWhatsApp dict={dict} locale="ar" />
    </>
  );
}

async function loadJourneys(): Promise<Journey[]> {
  return getJourneys();
}
