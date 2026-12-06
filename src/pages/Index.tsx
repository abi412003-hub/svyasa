import MegaMenuHeader from "@/components/MegaMenuHeader";
import MegaFooter from "@/components/MegaFooter";
import FloatingActions from "@/components/FloatingActions";
import ScrollProgress from "@/components/society/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import AnnouncementsTicker from "@/components/AnnouncementsTicker";
import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToSection } from "@/utils/scrollToSection";

// Everything below the first screen loads in parallel after the hero, without blocking it.
const AdmissionsShowcase = lazy(() => import("@/components/AdmissionsShowcase"));
const ProgramsSection = lazy(() => import("@/components/ProgramsSection"));
const WhySection = lazy(() => import("@/components/WhySection"));
const ResearchSection = lazy(() => import("@/components/ResearchSection"));
const CampusSection = lazy(() => import("@/components/CampusSection"));
const TourSpotlight = lazy(() => import("@/components/virtual-tour/TourSpotlight"));
const AffiliationsSection = lazy(() => import("@/components/AffiliationsSection"));
const DonateSection = lazy(() => import("@/components/donate/DonateSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const PresidentsNote = lazy(() => import("@/components/PresidentsNote"));
const ChancellorsNote = lazy(() => import("@/components/ChancellorsNote"));
const ViceChancellorsNote = lazy(() => import("@/components/ViceChancellorsNote"));
const HospitalPosterPopup = lazy(() => import("@/components/HospitalPosterPopup"));

/** Scrolls to /#section links (e.g. the 360° tour) once the lazy sections have mounted. */
const useHashScroll = () => {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash) return scrollToSection(decodeURIComponent(hash.slice(1)));
  }, [hash, key]);
};

const Index = () => {
  useHashScroll();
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
          <AdmissionsShowcase />
          <ProgramsSection />
          <WhySection />
          <ResearchSection />
          <CampusSection />
          <TourSpotlight />
          <PresidentsNote />
          <ChancellorsNote />
          <ViceChancellorsNote />
          <AffiliationsSection />
          <DonateSection />
          <CTASection />
          </Suspense>
        </main>
        <MegaFooter />
        <FloatingActions />
        <Suspense fallback={null}>
          <HospitalPosterPopup />
        </Suspense>
      </div>
    </>
  );
};

export default Index;
