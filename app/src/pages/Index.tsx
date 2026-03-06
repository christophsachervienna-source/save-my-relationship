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
  name: "Christoph Sacher — Relationship Coaching & Couples Therapy",
  description:
    "Relationship coaching and couples therapy with Christoph Sacher. Compassionate, direct, and effective support for individuals and couples.",
  url: "https://www.savemyrelationship.org",
  provider: {
    "@type": "Person",
    name: "Christoph Sacher",
    jobTitle: "Relationship Coach & Couples Therapist",
    email: "christoph@savemyrelationship.org",
  },
  areaServed: [
    { "@type": "Country", name: "US" },
    { "@type": "Country", name: "GB" },
    { "@type": "Country", name: "CA" },
    { "@type": "Country", name: "AU" },
  ],
  serviceType: ["Couples Therapy", "Relationship Coaching", "Couples Counseling"],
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
