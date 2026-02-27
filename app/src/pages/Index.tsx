import { Head } from "vite-react-ssg";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import PainPoints from "@/components/landing/PainPoints";
import SofortHilfe from "@/components/landing/SofortHilfe";
import HowItWorks from "@/components/landing/HowItWorks";
import FuerWen from "@/components/landing/FuerWen";
import About from "@/components/landing/About";
import Methode from "@/components/landing/Methode";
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Christoph Sacher – Beziehungscoaching",
  description:
    "Beziehungscoaching mit Herz & Verstand. Kostenlose Beziehungsanalyse in 3 Minuten – für Männer und Frauen.",
  url: "https://app-one-virid-42.vercel.app",
  provider: {
    "@type": "Person",
    name: "Christoph Sacher",
    jobTitle: "Beziehungscoach",
    email: "office@christophsacher.com",
  },
  areaServed: { "@type": "Country", name: "AT" },
  serviceType: "Beziehungscoaching",
};

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Head>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>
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
      <Methode />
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
