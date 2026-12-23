import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PainPointsSection from "@/components/PainPointsSection";
import PhilosophySection from "@/components/PhilosophySection";
import VerificationSection from "@/components/VerificationSection";
import CurriculumSection from "@/components/CurriculumSection";
import ResultsSection from "@/components/ResultsSection";
import FaqSection from "@/components/FaqSection";
import ConsultationSection from "@/components/ConsultationSection";
import Footer from "@/components/Footer";
import MobileStickyCta from "@/components/MobileStickyCta";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PainPointsSection />
        <PhilosophySection />
        <VerificationSection />
        <CurriculumSection />
        <ResultsSection />
        <FaqSection />
        <ConsultationSection />
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  );
}
