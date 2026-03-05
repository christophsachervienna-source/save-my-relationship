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
  name: "Christoph Sacher – Paartherapie & Beziehungscoaching",
  description:
    "Paartherapie & Beziehungscoaching mit Christoph Sacher. Paarberatung für Männer und Frauen – einfühlsam, direkt, wirksam.",
  url: "https://www.diebeziehungretten.de",
  provider: {
    "@type": "Person",
    name: "Christoph Sacher",
    jobTitle: "Beziehungscoach & Paartherapeut",
    email: "christoph@diebeziehungretten.de",
  },
  areaServed: [
    { "@type": "Country", name: "AT" },
    { "@type": "Country", name: "DE" },
    { "@type": "Country", name: "CH" },
  ],
  serviceType: ["Paartherapie", "Beziehungscoaching", "Paarberatung"],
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
      <Outcomes />
      <Methode />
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
