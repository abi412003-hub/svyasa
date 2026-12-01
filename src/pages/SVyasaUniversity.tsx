import MegaMenuHeader from "@/components/MegaMenuHeader";
import MegaFooter from "@/components/MegaFooter";
import FloatingActions from "@/components/FloatingActions";
import ScrollProgress from "@/components/society/ScrollProgress";
import Breadcrumb from "@/components/Breadcrumb";
import UniversityHero from "@/components/university/UniversityHero";
import UniversityTimeline from "@/components/university/UniversityTimeline";
import UniversityAccreditations from "@/components/university/UniversityAccreditations";
import UniversityKeyFacts from "@/components/university/UniversityKeyFacts";
import UniversityCampuses from "@/components/university/UniversityCampuses";
import AboutIntro from "@/components/about/AboutIntro";
import FounderSpotlight from "@/components/about/FounderSpotlight";
import WhyVyasa from "@/components/about/WhyVyasa";
import LeadershipQuotes from "@/components/about/LeadershipQuotes";
import VisionMission from "@/components/about/VisionMission";
import Objectives from "@/components/about/Objectives";
import Achievements from "@/components/about/Achievements";
import AboutCTA from "@/components/about/AboutCTA";

const SVyasaUniversity = () => {
  const breadcrumbItems = [
    { label: "About Us", href: "/about" },
    { label: "S-VYASA University" },
  ];

  return (
    <>
      <div className="min-h-screen">
        <ScrollProgress />
        <MegaMenuHeader />
        <Breadcrumb items={breadcrumbItems} />
        <main id="main-content" tabIndex={-1}>
          {/* Same section order as svyasa.edu.in/s-vyasa-university.php */}
          <UniversityHero />
          <AboutIntro />
          <FounderSpotlight />
          <WhyVyasa />
          <LeadershipQuotes />
          <VisionMission />
          <Objectives />
          <Achievements />
          {/* Additional detail */}
          <UniversityTimeline />
          <UniversityAccreditations />
          <UniversityKeyFacts />
          <UniversityCampuses />
          <AboutCTA />
        </main>
        <MegaFooter />
        <FloatingActions />
      </div>
    </>
  );
};

export default SVyasaUniversity;
