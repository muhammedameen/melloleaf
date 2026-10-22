import HeroSection from "@/components/sections/HeroSection";
import SleepWakeUpSection from "@/components/sections/SleepWakeUpSection";
import CostOfBadSleepSection from "@/components/sections/CostOfBadSleepSection";
import MeetMellySection from "@/components/sections/MeetMellySection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import SleepScienceSection from "@/components/sections/SleepScienceSection";
import BlogPreviewSection from "@/components/sections/BlogPreviewSection";
import SleepQuizSection from "@/components/sections/SleepQuizSection";
import FooterCTASection from "@/components/sections/FooterCTASection";
import NewsletterSection from "@/components/sections/NewsletterSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <SleepWakeUpSection />
      <CostOfBadSleepSection />
      <MeetMellySection />
      <HowItWorksSection />
      <SleepScienceSection />
      <BlogPreviewSection />
      <SleepQuizSection />
      <FooterCTASection />
      <NewsletterSection />
    </main>
  );
}
