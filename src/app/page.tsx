import Navigation from "@/components/navigation";
import HeroSection from "@/components/HeroSection";
import GovernmentSchemes from "@/components/GovernmentSchemes";
import WomenLedBusinesses from "@/components/WomenLedBusinesses";
import PastelVasesBanner from "@/components/PastelVasesBanner";
import AuthenticLocalProducts from "@/components/AuthenticLocalProducts";
import WomenPoweringChange from "@/components/WomenPoweringChange";
import SkillDevelopmentPrograms from "@/components/SkillDevelopmentPrograms";
import SportFitness from "@/components/SportFitness";
import LearnByMentors from "@/components/LearnByMentors";
import WomanOfTheWeek from "@/components/WomanOfTheWeek";
import UpcomingEvents from "@/components/UpcomingEvents";
import SuccessStories from "@/components/SuccessStories";
import FAQSection from "@/components/FAQSection";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f7f7]">
      <Navigation />
      <HeroSection />
      <GovernmentSchemes />
      <WomenLedBusinesses />
      <PastelVasesBanner />
      <AuthenticLocalProducts />
      <WomenPoweringChange />
      <SkillDevelopmentPrograms />
      <SportFitness />
      <LearnByMentors />
      <WomanOfTheWeek />
      <UpcomingEvents />
      <SuccessStories />
      <FAQSection />
      <Footer />
    </main>
  );
}
