import MegaMenuHeader from "@/components/MegaMenuHeader";
import MegaFooter from "@/components/MegaFooter";
import FloatingActions from "@/components/FloatingActions";
import ScrollProgress from "@/components/society/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import AnnouncementsTicker from "@/components/AnnouncementsTicker";
import { lazy, Suspense } from "react";

// Everything below the first screen loads in parallel after the hero, without blocking it.
const ProgramsSection = lazy(() => import("@/components/ProgramsSection"));
const WhySection = lazy(() => import("@/components/WhySection"));
const ResearchSection = lazy(() => import("@/components/ResearchSection"));
const CampusSection = lazy(() => import("@/components/CampusSection"));
const TourBand = lazy(() => import("@/components/virtual-tour/TourBand"));
const TestimonialsSection = lazy(() => import("@/components/TestimonialsSection"));
const AffiliationsSection = lazy(() => import("@/components/AffiliationsSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const PresidentsNote = lazy(() => import("@/components/PresidentsNote"));
const ChancellorsNote = lazy(() => import("@/components/ChancellorsNote"));
const ViceChancellorsNote = lazy(() => import("@/components/ViceChancellorsNote"));

const Index = () => {
  return (
    <>
      <div className="min-h-screen">
        <ScrollProgress />
        <MegaMenuHeader />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <StatsSection />
          <AnnouncementsTicker />
          <Suspense fallback={<div className="min-h-[60vh]" />}>
          <ProgramsSection />
          <WhySection />
          <ResearchSection />
          <CampusSection />
          <TourBand />
          <PresidentsNote />
          <ChancellorsNote />
          <ViceChancellorsNote />
          <TestimonialsSection />
          <AffiliationsSection />
          <CTASection />
          </Suspense>
        </main>
        <MegaFooter />
        <FloatingActions />
      </div>
    </>
  );
};

export default Index;
