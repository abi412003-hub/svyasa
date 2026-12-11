import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ScrollToAnchor } from "@/hooks/useScrollToAnchor";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import Index from "./pages/Index";
import ExternalRedirect from "./components/ExternalRedirect";
import { CODE_ONLINE_COURSES, CODE_SITE } from "./config/links";
import { APPLY_URL } from "./lib/applyLink";

const About = lazy(() => import("./pages/About"));
const Society = lazy(() => import("./pages/Society"));
const Administration = lazy(() => import("./pages/Administration"));
const Accreditation = lazy(() => import("./pages/Accreditation"));
const Publications = lazy(() => import("./pages/Publications"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const StudentWelfareCommittee = lazy(() => import("./pages/StudentWelfareCommittee"));
const PrashantiCampus = lazy(() => import("./pages/PrashantiCampus"));
const GlobalCityCampus = lazy(() => import("./pages/GlobalCityCampus"));
const FacilityPrashantiCampus = lazy(() => import("./pages/FacilityPrashantiCampus"));
const Admissions = lazy(() => import("./pages/Admissions"));
const ProgrammeFinder = lazy(() => import("./pages/ProgrammeFinder"));
const Sitemap = lazy(() => import("./pages/Sitemap"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const Alumni = lazy(() => import("./pages/Alumni"));
const LifeAtSvyasa = lazy(() => import("./pages/LifeAtSvyasa"));
const NewsEvents = lazy(() => import("./pages/NewsEvents"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Careers = lazy(() => import("./pages/Careers"));
const Exams = lazy(() => import("./pages/Exams"));
const Library = lazy(() => import("./pages/Library"));
const DirectorateInternationalAffairs = lazy(() => import("./pages/DirectorateInternationalAffairs"));
const IQAC = lazy(() => import("./pages/IQAC"));
const MandatoryDisclosure = lazy(() => import("./pages/MandatoryDisclosure"));
const AIU = lazy(() => import("./pages/AIU"));
const IIC = lazy(() => import("./pages/IIC"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CategoryLanding = lazy(() => import("./pages/CategoryLanding"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const Organogram = lazy(() => import("./pages/Organogram"));
const SVyasaUniversity = lazy(() => import("./pages/SVyasaUniversity"));
const TrainingLayout = lazy(() => import("./components/training/TrainingLayout"));
const TrainingHome = lazy(() => import("./pages/training/TrainingHome"));
const TrainingAbout = lazy(() => import("./pages/training/TrainingAbout"));
const TrainingCourses = lazy(() => import("./pages/training/TrainingCourses"));
const TrainingCategory = lazy(() => import("./pages/training/TrainingCategory"));
const TrainingAdmissions = lazy(() => import("./pages/training/TrainingAdmissions"));
const TrainingInstitutions = lazy(() => import("./pages/training/TrainingInstitutions"));
const TrainingFaculty = lazy(() => import("./pages/training/TrainingFaculty"));
const TrainingFAQs = lazy(() => import("./pages/training/TrainingFAQs"));
const TrainingContact = lazy(() => import("./pages/training/TrainingContact"));
const ImageManager = lazy(() => import("./pages/ImageManager"));
const ResearchAbout = lazy(() => import("./pages/research/ResearchAbout"));
const CARIM = lazy(() => import("./pages/research/CARIM"));
const OngoingProjects = lazy(() => import("./pages/research/OngoingProjects"));
const ResearchFacility = lazy(() => import("./pages/research/ResearchFacility"));
const ResearchFaculty = lazy(() => import("./pages/research/ResearchFaculty"));
const CompletedProjects = lazy(() => import("./pages/research/CompletedProjects"));
const ResearchPublications = lazy(() => import("./pages/research/ResearchPublications"));
const LabEvents = lazy(() => import("./pages/research/LabEvents"));
const AdoptProject = lazy(() => import("./pages/research/AdoptProject"));
const DivisionYogaLifeSciences = lazy(() => import("./pages/research/DivisionYogaLifeSciences"));
const DivisionYogaPhysicalSciences = lazy(() => import("./pages/research/DivisionYogaPhysicalSciences"));
const DivisionYogaManagement = lazy(() => import("./pages/research/DivisionYogaManagement"));
const DivisionYogaHumanities = lazy(() => import("./pages/research/DivisionYogaHumanities"));
const DivisionYogaSpirituality = lazy(() => import("./pages/research/DivisionYogaSpirituality"));
const EdtechPartners = lazy(() => import("./pages/EdtechPartners"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"));
const AdminCourseList = lazy(() => import("./pages/admin/AdminCourseList"));
const AdminCourseEditor = lazy(() => import("./pages/admin/AdminCourseEditor"));
const AdminCategoryList = lazy(() => import("./pages/admin/AdminCategoryList"));
const AdminCategoryEditor = lazy(() => import("./pages/admin/AdminCategoryEditor"));
const ContentfulCMS = lazy(() => import("./pages/admin/ContentfulCMS"));
const AdminFacultyList = lazy(() => import("./pages/admin/AdminFacultyList"));
const AdminFacultyEditor = lazy(() => import("./pages/admin/AdminFacultyEditor"));
const DivisionPage = lazy(() => import("./pages/DivisionPage"));
const SchoolPage = lazy(() => import("./pages/SchoolPage"));
const Guests = lazy(() => import("./pages/Guests"));
const Faculty = lazy(() => import("./pages/Faculty"));
const NewsAdminLayout = lazy(() => import("./components/news-admin/NewsAdminLayout"));
const NewsAdminDashboard = lazy(() => import("./pages/news-admin/Dashboard"));
const NewsList = lazy(() => import("./pages/news-admin/NewsList"));
const NewsForm = lazy(() => import("./pages/news-admin/NewsForm"));
const EventsList = lazy(() => import("./pages/news-admin/EventsList"));
const EventForm = lazy(() => import("./pages/news-admin/EventForm"));
const BulkImport = lazy(() => import("./pages/news-admin/BulkImport"));
const ExportPage = lazy(() => import("./pages/news-admin/ExportPage"));


const queryClient = new QueryClient();

const App = () => (
  <LanguageProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToAnchor />
        <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
        <Routes>
          {/* Core Pages */}
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/society" element={<Society />} />
          <Route path="/administration" element={<Administration />} />
          <Route path="/organogram" element={<Organogram />} />
          
          {/* Divisions & Schools */}
          <Route path="/divisions/yoga-humanities/schools/school-of-sports-sciences" element={<Navigate to="/divisions/yoga-humanities" replace />} />
          {/* CODE lives on its own site */}
          <Route path="/divisions/code/schools/online-courses" element={<ExternalRedirect to={CODE_ONLINE_COURSES} label="CODE online courses – svyasadde.com" />} />
          <Route path="/divisions/code/*" element={<ExternalRedirect to={CODE_SITE} label="CODE – svyasadde.com" />} />
          <Route path="/divisions/:slug" element={<DivisionPage />} />
          <Route path="/divisions/:divisionSlug/schools/:schoolSlug" element={<SchoolPage />} />
          
          {/* About Section */}
          <Route path="/s-vyasa-university" element={<SVyasaUniversity />} />
          <Route path="/accreditation" element={<Accreditation />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/student-welfare-committee" element={<StudentWelfareCommittee />} />
          
          {/* Dynamic Course Routes */}
          <Route path="/programs/:category" element={<CategoryLanding />} />
          <Route path="/courses/bnys" element={<Navigate to="/courses/bachelor-of-naturopathy-yogic-sciences" replace />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          
          {/* Admissions & Campus */}
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/programme-finder" element={<ProgrammeFinder />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/virtual-tour" element={<Navigate to="/#virtual-tour" replace />} />
          <Route path="/360-tour" element={<Navigate to="/#virtual-tour" replace />} />
          <Route path="/campus-tour" element={<Navigate to="/#virtual-tour" replace />} />
          <Route path="/program-finder" element={<Navigate to="/programme-finder" replace />} />
          <Route path="/find-your-programme" element={<Navigate to="/programme-finder" replace />} />
          <Route path="/global-city-campus" element={<GlobalCityCampus />} />
          <Route path="/prashanti-campus" element={<PrashantiCampus />} />
          <Route path="/prashanthi-campus" element={<PrashantiCampus />} />
          <Route path="/facility-prashanti-campus" element={<FacilityPrashantiCampus />} />
          <Route path="/life-at-svyasa" element={<LifeAtSvyasa />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
          <Route path="/apply" element={<ExternalRedirect to={APPLY_URL} label="the S-VYASA application form" />} />
          <Route path="/apply/:campus" element={<ExternalRedirect to={APPLY_URL} label="the S-VYASA application form" />} />
          
          {/* Legacy course redirects → dynamic /courses/:slug */}
          <Route path="/bca" element={<Navigate to="/programs/bca" replace />} />
          <Route path="/bca-cybersecurity-ethical-hacking-digital-forensics" element={<Navigate to="/courses/bca-cybersecurity-ethical-hacking-digital-forensics" replace />} />
          <Route path="/bca-artificial-intelligence-cloud-computing-devops" element={<Navigate to="/courses/bca-artificial-intelligence-cloud-computing-devops" replace />} />
          <Route path="/bca-data-science-artificial-intelligence-big-data-analytics" element={<Navigate to="/courses/bca-data-science-artificial-intelligence-big-data-analytics" replace />} />
          <Route path="/bca-cloud-computing-cybersecurity-ethical-hacking" element={<Navigate to="/courses/bca-cloud-computing-cybersecurity-ethical-hacking" replace />} />
          <Route path="/bca-artificial-intelligence-robotics-internet-of-things" element={<Navigate to="/courses/bca-artificial-intelligence-robotics-internet-of-things" replace />} />
          <Route path="/bca-artificial-intelligence-machine-learning-robotics" element={<Navigate to="/courses/bca-artificial-intelligence-machine-learning-robotics" replace />} />
          <Route path="/bba" element={<Navigate to="/programs/bba" replace />} />
          <Route path="/bba-in-sports-management" element={<Navigate to="/courses/bba-in-sports-management" replace />} />
          <Route path="/bba-logistics-and-aviation" element={<Navigate to="/courses/bba-logistics-and-aviation" replace />} />
          <Route path="/bba-business-management-digital-marketing-business-analytics" element={<Navigate to="/courses/bba-business-management-digital-marketing-business-analytics" replace />} />
          <Route path="/bba-entrepreneurship-innovation-business-analytics" element={<Navigate to="/courses/bba-entrepreneurship-innovation-business-analytics" replace />} />
          <Route path="/bba-logistics-supply-chain-management-port-management" element={<Navigate to="/courses/bba-logistics-supply-chain-management-port-management" replace />} />
          <Route path="/bcom" element={<Navigate to="/programs/bcom" replace />} />
          <Route path="/b-com-international-accounting-finance-integrated-with-acca" element={<Navigate to="/courses/bcom-international-accounting-finance-acca" replace />} />
          <Route path="/btech" element={<Navigate to="/programs/btech" replace />} />
          <Route path="/niat-corporate-b-tech-in-cse" element={<Navigate to="/courses/niat-corporate-btech-cse" replace />} />
          <Route path="/btech-computer-science-and-engineering" element={<Navigate to="/courses/btech-computer-science-engineering" replace />} />
          <Route path="/btech-computer-science-and-information-technology" element={<Navigate to="/courses/btech-computer-science-information-technology" replace />} />
          <Route path="/btech-computer-science-software-engineering" element={<Navigate to="/courses/btech-computer-science-software-engineering" replace />} />
          <Route path="/btech-artificial-intelligence-machine-learning" element={<Navigate to="/courses/btech-artificial-intelligence-machine-learning" replace />} />
          <Route path="/btech-computer-science-engineering-data-science" element={<Navigate to="/courses/btech-computer-science-engineering-data-science" replace />} />
          <Route path="/btech-computer-science-engineering-cyber-security" element={<Navigate to="/courses/btech-computer-science-engineering-cyber-security" replace />} />
          <Route path="/bsc" element={<Navigate to="/programs/bsc" replace />} />
          <Route path="/bsc-computer-science" element={<Navigate to="/courses/bsc-computer-science" replace />} />
          <Route path="/bsc-artificial-intelligence-machine-learning-robotics" element={<Navigate to="/programs/bsc" replace />} />
          <Route path="/bsc-clinical-psychology" element={<Navigate to="/courses/bsc-clinical-psychology" replace />} />
          <Route path="/bachelor-of-physiotherapy" element={<Navigate to="/courses/bachelor-of-physiotherapy" replace />} />
          <Route path="/bachelor-of-occupational-therapy" element={<Navigate to="/courses/bachelor-of-occupational-therapy" replace />} />
          
          {/* Postgraduate redirects */}
          <Route path="/mca" element={<Navigate to="/programs/mca" replace />} />
          <Route path="/mca-cloud-computing-devops" element={<Navigate to="/courses/mca-cloud-computing-devops" replace />} />
          <Route path="/mca-cybersecurity-ethical-hacking-cyber-forensics" element={<Navigate to="/courses/mca-cybersecurity-ethical-hacking-cyber-forensics" replace />} />
          <Route path="/mca-artificial-intelligence-machine-learning-data-science" element={<Navigate to="/courses/mca-artificial-intelligence-machine-learning-data-science" replace />} />
          <Route path="/mca-data-science" element={<Navigate to="/courses/mca-data-science" replace />} />
          <Route path="/mca-data-science-big-data-analytics" element={<Navigate to="/courses/mca-data-science" replace />} />
          <Route path="/mca-data-science-internet-of-things" element={<Navigate to="/programs/mca" replace />} />
          <Route path="/mba" element={<Navigate to="/programs/mba" replace />} />
          <Route path="/mba-dual-specialisation" element={<Navigate to="/courses/mba-dual-specialisation" replace />} />
          <Route path="/mba-marketing-finance-business-analytics" element={<Navigate to="/courses/mba-marketing-finance-business-analytics" replace />} />
          <Route path="/mba-hospital-administration-with-medical-tourism" element={<Navigate to="/courses/mba-hospital-administration-medical-tourism" replace />} />
          <Route path="/mba-logistics-and-supply-chain-management" element={<Navigate to="/courses/mba-logistics-supply-chain-management" replace />} />
          <Route path="/mba-digital-business-management-data-analytics" element={<Navigate to="/courses/mba-digital-business-management-data-analytics" replace />} />
          <Route path="/mba-pro-ai-data-analytics" element={<Navigate to="/courses/mba-pro-ai-data-analytics" replace />} />
          <Route path="/mba-digital-marketing-and-ai" element={<Navigate to="/courses/mba-digital-marketing-ai" replace />} />
          <Route path="/msc" element={<Navigate to="/programs/msc" replace />} />
          <Route path="/msc-cybersecurity-ethical-hacking-cyber-forensics" element={<Navigate to="/courses/msc-cybersecurity-ethical-hacking-cyber-forensics" replace />} />
          <Route path="/msc-data-science" element={<Navigate to="/courses/msc-data-science" replace />} />
          <Route path="/msc-data-science-big-data-analytics" element={<Navigate to="/courses/msc-data-science" replace />} />
          <Route path="/msc-clinical-psychology" element={<Navigate to="/courses/msc-clinical-psychology" replace />} />
          <Route path="/msc-neuropsychology" element={<Navigate to="/courses/msc-neuropsychology" replace />} />
          <Route path="/msc-counselling-psychology" element={<Navigate to="/courses/msc-counselling-psychology" replace />} />
          <Route path="/msc-health-psychology" element={<Navigate to="/courses/msc-health-psychology" replace />} />
          
          {/* D.Sc., D.Litt */}
          <Route path="/dlit" element={<Navigate to="/courses/dsc-dlitt" replace />} />

          {/* Academics section landing pages (official URL names) */}
          <Route path="/undergraduate" element={<Navigate to="/programs/undergraduate" replace />} />
          <Route path="/postgraduate" element={<Navigate to="/programs/postgraduate" replace />} />
          <Route path="/physiotherapy" element={<Navigate to="/programs/physiotherapy" replace />} />
          <Route path="/master-of-physiotherapy" element={<Navigate to="/courses/master-of-physiotherapy" replace />} />
          <Route path="/distance-learning" element={<Navigate to="/programs/distance-learning" replace />} />
          <Route path="/yoga-acadamic-program" element={<Navigate to="/programs/yoga-programmes" replace />} />
          <Route path="/phd-acadamic-programs" element={<Navigate to="/programs/phd-programmes" replace />} />

          {/* Yoga Programs redirects */}
          <Route path="/yoga-programs" element={<Navigate to="/programs/yoga-programmes" replace />} />
          <Route path="/ayurveda-lifestyle-management-course" element={<Navigate to="/courses/ayurveda-lifestyle-management" replace />} />
          <Route path="/yoga-instructor-course" element={<Navigate to="/courses/yoga-instructor-course" replace />} />
          <Route path="/non-residential-yic" element={<Navigate to="/courses/non-residential-yic" replace />} />
          <Route path="/bsc-yoga-vedic-therapy" element={<Navigate to="/courses/bsc-yoga-vedic-therapy" replace />} />
          <Route path="/bachelor-of-science-in-yoga-therapy" element={<Navigate to="/courses/bsc-yoga-therapy" replace />} />
          <Route path="/master-of-science-in-yoga-therapy" element={<Navigate to="/courses/msc-yoga-therapy" replace />} />
          <Route path="/master-of-science-yoga-vedic-therapy" element={<Navigate to="/courses/msc-yoga-vedic-therapy" replace />} />
          <Route path="/bachelor-of-naturopathy-and-yogic-sciences" element={<Navigate to="/courses/bachelor-of-naturopathy-yogic-sciences" replace />} />
          <Route path="/doctor-of-medicine-yoga" element={<Navigate to="/courses/doctor-of-medicine-yoga" replace />} />
          <Route path="/post-graduate-diploma-in-yoga-therapy" element={<Navigate to="/courses/pg-diploma-yoga-therapy" replace />} />
          <Route path="/post-graduate-yoga-diploma-for-doctors" element={<Navigate to="/courses/pg-diploma-yoga-for-doctors" replace />} />
          <Route path="/phd-yoga" element={<Navigate to="/courses/phd-yoga" replace />} />
          <Route path="/self-management-of-excessive-tension" element={<Navigate to="/courses/self-management-excessive-tension" replace />} />
          <Route path="/division-of-yoga-and-humanities" element={<Navigate to="/courses/division-yoga-humanities" replace />} />
          <Route path="/aerial-yoga-teacher-training-course" element={<Navigate to="/courses/aerial-yoga-teacher-training" replace />} />
          <Route path="/personality-development-camp" element={<ExternalRedirect to="https://www.svyasa.edu.in/personality-development-camp.php" label="Personality Development Camp" />} />
          <Route path="/personality-development-camp-for-children" element={<ExternalRedirect to="https://www.svyasa.edu.in/personality-development-camp-for-children.php" label="Personality Development Camp for Children" />} />
          <Route path="/himalaya-yoga-olympiad" element={<ExternalRedirect to="https://www.svyasa.edu.in/himalaya-yoga-olympiad.php" label="Himalaya Yoga Olympiad" />} />
          <Route path="/master-of-arts-in-yoga" element={<Navigate to="/courses/master-of-arts-yoga-darshanam" replace />} />
          <Route path="/spec" element={<Navigate to="/programs/yoga-programmes" replace />} />
          
          {/* Ph.D Programs redirects */}
          <Route path="/phd-programs" element={<Navigate to="/programs/phd-programmes" replace />} />
          <Route path="/doctor-of-philosophy-in-computer-science" element={<Navigate to="/courses/phd-computer-science" replace />} />
          <Route path="/doctor-of-philosophy-in-computer-science-and-engineering" element={<Navigate to="/courses/phd-computer-science-engineering" replace />} />
          <Route path="/doctor-of-philosophy-in-management-and-commerce" element={<Navigate to="/courses/phd-commerce-management" replace />} />
          <Route path="/doctor-of-philosophy-in-applied-sciences" element={<Navigate to="/courses/phd-applied-sciences" replace />} />
          <Route path="/doctor-of-philosophy-in-allied-sciences" element={<Navigate to="/courses/phd-allied-sciences" replace />} />
          <Route path="/doctor-of-philosophy-in-english" element={<Navigate to="/courses/phd-english" replace />} />
          
          {/* Allied Healthcare */}
          <Route path="/allied-sciences" element={<Navigate to="/programs/allied-sciences" replace />} />
          
          {/* Department redirects */}
          <Route path="/department-of-commerce-and-management" element={<Navigate to="/divisions/yoga-management-studies/schools/school-of-commerce-and-management" replace />} />
          <Route path="/department-of-engineering-and-technology" element={<Navigate to="/divisions/yoga-physical-sciences/schools/school-of-engineering" replace />} />
          <Route path="/department-of-computer-science-application" element={<Navigate to="/divisions/yoga-physical-sciences/schools/school-of-computer-sciences" replace />} />
          <Route path="/department-of-allied-health-care-professionals" element={<Navigate to="/divisions/yoga-life-sciences/schools/school-of-allied-and-healthcare" replace />} />
          <Route path="/department-of-allied-health-science" element={<Navigate to="/divisions/yoga-life-sciences/schools/school-of-allied-and-healthcare" replace />} />
          <Route path="/department-of-physiotherapy" element={<Navigate to="/divisions/yoga-life-sciences/schools/school-of-physiotherapy" replace />} />
          <Route path="/division-of-yoga-and-humanities-gcc" element={<Navigate to="/divisions/yoga-humanities" replace />} />
          <Route path="/department-of-science-and-humanities" element={<Navigate to="/divisions/yoga-humanities" replace />} />
          
          {/* Research */}
          <Route path="/research" element={<ResearchAbout />} />
          <Route path="/research/carim" element={<CARIM />} />
          <Route path="/divisions/anvesana/schools/carim" element={<Navigate to="/research/carim" replace />} />
          <Route path="/research/facility" element={<ResearchFacility />} />
          <Route path="/research/faculty" element={<ResearchFaculty />} />
          <Route path="/research/ongoing-projects" element={<OngoingProjects />} />
          <Route path="/research/completed-projects" element={<CompletedProjects />} />
          <Route path="/research/adopt-project" element={<AdoptProject />} />
          <Route path="/research/publications" element={<ResearchPublications />} />
          <Route path="/research/lab-events" element={<LabEvents />} />
          <Route path="/research/cpeb" element={<Navigate to="/research" replace />} />
          <Route path="/research/division-yoga-life-sciences" element={<DivisionYogaLifeSciences />} />
          <Route path="/research/division-yoga-physical-sciences" element={<DivisionYogaPhysicalSciences />} />
          <Route path="/research/division-yoga-management" element={<DivisionYogaManagement />} />
          <Route path="/research/division-yoga-humanities" element={<DivisionYogaHumanities />} />
          <Route path="/research/division-yoga-spirituality" element={<DivisionYogaSpirituality />} />
          
          {/* Important Links */}
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/career" element={<Navigate to="/careers" replace />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/library" element={<Library />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/iqac" element={<IQAC />} />
          <Route path="/edtech-partners" element={<EdtechPartners />} />
          <Route path="/mandatory-disclosure" element={<MandatoryDisclosure />} />
          <Route path="/iic" element={<IIC />} />
          <Route path="/aiu" element={<AIU />} />
          <Route path="/directorate-of-international-affairs" element={<DirectorateInternationalAffairs />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/guests" element={<Guests />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/alumni-members" element={<Navigate to="/alumni" replace />} />
          <Route path="/faculty" element={<Faculty />} />
          
          {/* Training Portal */}
          <Route path="/training" element={<TrainingLayout />}>
            <Route index element={<TrainingHome />} />
            <Route path="about" element={<TrainingAbout />} />
            <Route path="courses" element={<TrainingCourses />} />
            <Route path="courses/:category" element={<TrainingCategory />} />
            <Route path="delivery" element={<ExternalRedirect to={CODE_SITE} label="CODE – svyasadde.com" />} />
            <Route path="admissions" element={<TrainingAdmissions />} />
            <Route path="institutions-psu" element={<TrainingInstitutions />} />
            <Route path="faculty" element={<TrainingFaculty />} />
            <Route path="faqs" element={<TrainingFAQs />} />
            <Route path="contact" element={<TrainingContact />} />
          </Route>
          
          {/* Admin Tools */}
          <Route path="/admin/image-manager" element={<ImageManager />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="courses" element={<AdminCourseList />} />
            <Route path="courses/:id" element={<AdminCourseEditor />} />
            <Route path="categories" element={<AdminCategoryList />} />
            <Route path="categories/:id" element={<AdminCategoryEditor />} />
            <Route path="faculty" element={<AdminFacultyList />} />
            <Route path="faculty/:id" element={<AdminFacultyEditor />} />
            <Route path="cms" element={<ContentfulCMS />} />
          </Route>
          
          {/* News & Events Admin */}
          <Route path="/news-admin" element={<NewsAdminLayout />}>
            <Route index element={<NewsAdminDashboard />} />
            <Route path="news" element={<NewsList />} />
            <Route path="news/new" element={<NewsForm />} />
            <Route path="news/:id/edit" element={<NewsForm />} />
            <Route path="events" element={<EventsList />} />
            <Route path="events/new" element={<EventForm />} />
            <Route path="events/:id/edit" element={<EventForm />} />
            <Route path="import" element={<BulkImport />} />
            <Route path="export" element={<ExportPage />} />
          </Route>

          {/* Catch-all 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </LanguageProvider>
);

export default App;
