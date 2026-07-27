import Hero from "@/components/Hero";
import AboutBlurb from "@/components/AboutBlurb";
import CaseStudies from "@/components/CaseStudies";
import ExpertiseGrid from "@/components/ExpertiseGrid";
import ProcessTeaser from "@/components/ProcessTeaser";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutBlurb />
      <CaseStudies />
      <ExpertiseGrid />
      <ProcessTeaser />
      <CTASection />
    </>
  );
}
