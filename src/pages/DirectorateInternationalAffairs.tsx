import Layout from "@/components/layout/Layout";
import Breadcrumb from "@/components/Breadcrumb";
import DIAHero from "@/components/international-affairs/DIAHero";
import DIANavigation from "@/components/international-affairs/DIANavigation";
import DIAContent from "@/components/international-affairs/DIAContent";
import DIAForm from "@/components/international-affairs/DIAForm";
import DIAStats from "@/components/international-affairs/DIAStats";
import DIATeam from "@/components/international-affairs/DIATeam";
import DIAMous from "@/components/international-affairs/DIAMous";
import DIAStudents from "@/components/international-affairs/DIAStudents";
import DIABadge from "@/components/international-affairs/DIABadge";
import DIACTA from "@/components/international-affairs/DIACTA";

/**
 * Directorate of International Affairs. Content follows the official pages on
 * svyasa.edu.in: overview, team, international MoUs and international students.
 */
const DirectorateInternationalAffairs = () => {
  const breadcrumbItems = [{ label: "Directorate of International Affairs" }];

  return (
    <Layout>
      <DIAHero />
      <DIANavigation />
      <Breadcrumb items={breadcrumbItems} />

      {/* Overview + enquiry form */}
      <section id="overview" className="scroll-mt-6 py-12 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <DIAContent />
            </div>
            <div id="contact" className="scroll-mt-6 lg:col-span-2">
              <DIAForm />
            </div>
          </div>
        </div>
      </section>

      <DIAStats />
      <DIATeam />
      <DIAMous />
      <DIAStudents />
      <DIABadge />
      <DIACTA />
    </Layout>
  );
};

export default DirectorateInternationalAffairs;
