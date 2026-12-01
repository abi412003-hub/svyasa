import MegaMenuHeader from "@/components/MegaMenuHeader";
import MegaFooter from "@/components/MegaFooter";
import FloatingActions from "@/components/FloatingActions";
import ScrollProgress from "@/components/society/ScrollProgress";
import Breadcrumb from "@/components/Breadcrumb";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import FounderSpotlight from "@/components/about/FounderSpotlight";
import WhyVyasa from "@/components/about/WhyVyasa";
import LeadershipQuotes from "@/components/about/LeadershipQuotes";
import VisionMission from "@/components/about/VisionMission";
import Objectives from "@/components/about/Objectives";
import Achievements from "@/components/about/Achievements";
import AboutCTA from "@/components/about/AboutCTA";

const About = () => {
  const breadcrumbItems = [
    { label: "About Us" },
  ];

  return (
    <>
      
      <div className="min-h-screen">
        <ScrollProgress />
        <MegaMenuHeader />
        <Breadcrumb items={breadcrumbItems} />
        <main id="main-content" tabIndex={-1}>
          <AboutHero />
          <AboutIntro />
          <FounderSpotlight />
          <WhyVyasa />
          <LeadershipQuotes />
          <VisionMission />
          <Objectives />
          <Achievements />
          <AboutCTA />
        </main>
        <MegaFooter />
        <FloatingActions />
      </div>
    </>
  );
};

export default About;
