import SkipLink from "@/components/SkipLink";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import FeaturedProjects from "@/components/FeaturedProjects";
import SkillsSection from "@/components/SkillsSection";
import PortfolioTechStack from "@/components/PortfolioTechStack";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { SeasonalBackdrop } from "@/components/SeasonalBackdrop";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--md-surface)] text-[var(--md-on-surface)] flex flex-col selection:bg-[var(--md-primary-container)] selection:text-[var(--md-on-primary-container)]">
      <SeasonalBackdrop />
      <SkipLink />

      <Navbar />

      <main id="main-content" className="relative z-10 flex-1">
        <Hero />
        <Metrics />
        <ExperienceTimeline />
        <FeaturedProjects />
        <SkillsSection />
        <PortfolioTechStack />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
