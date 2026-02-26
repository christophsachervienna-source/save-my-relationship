import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import PainPoints from "@/components/landing/PainPoints";
import SofortHilfe from "@/components/landing/SofortHilfe";
import HowItWorks from "@/components/landing/HowItWorks";
import FuerWen from "@/components/landing/FuerWen";
import About from "@/components/landing/About";
import Outcomes from "@/components/landing/Outcomes";
import Comparison from "@/components/landing/Comparison";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import Newsletter from "@/components/landing/Newsletter";
import AssessmentCTA from "@/components/landing/AssessmentCTA";
import Footer from "@/components/landing/Footer";
import WhatsAppButton from "@/components/landing/WhatsAppButton";
import ExitIntentPopup from "@/components/landing/ExitIntentPopup";
import ScrollProgress from "@/components/ScrollProgress";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <WhatsAppButton />
      <ExitIntentPopup />
      <Hero />
      <PainPoints />
      <SofortHilfe />
      <HowItWorks />
      <FuerWen />
      <About />
      <Outcomes />
      <Comparison />
      <Testimonials />
      <FAQ />
      <AssessmentCTA />
      <Newsletter />
      <Footer />
    </main>
  );
};

export default Index;
