import { JsonLd, organizationSchema } from "@/components/seo/json-ld";
import { Hero } from "@/components/marketing/sections/hero";
import { SocialProof } from "@/components/marketing/sections/social-proof";
import { Empathy } from "@/components/marketing/sections/empathy";
import { PillarsSection } from "@/components/marketing/sections/pillars-section";
import { MvgSection } from "@/components/marketing/sections/mvg-section";
import { FeaturedJobs } from "@/components/marketing/sections/featured-jobs";
import { UpcomingEvents } from "@/components/marketing/sections/upcoming-events";
import { Spotlight } from "@/components/marketing/sections/spotlight";
import { VoiceSection } from "@/components/marketing/sections/voice-section";
import { CtaBand } from "@/components/marketing/sections/cta-band";
import { FaqSection } from "@/components/marketing/sections/faq-section";

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <Hero />
      <SocialProof />
      <Empathy />
      <PillarsSection />
      <MvgSection />
      <FeaturedJobs />
      <UpcomingEvents />
      <Spotlight />
      <VoiceSection />
      <CtaBand />
      <FaqSection />
    </>
  );
}
