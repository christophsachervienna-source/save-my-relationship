import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const AssessmentCTA = () => {
  return (
    <section className="py-32 bg-primary relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold/5 translate-y-1/2 -translate-x-1/3" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-5xl text-primary-foreground mb-6 leading-tight">
            Der erste Schritt ist der{" "}
            <span className="text-gradient-gold italic">wichtigste</span>
          </h2>
          <p className="font-body text-primary-foreground/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Mach jetzt die kostenlose Beziehungsanalyse und finde heraus, wo deine
            Beziehung wirklich steht. In nur 3 Minuten – vertraulich und
            unverbindlich.
          </p>
          <Button variant="hero" size="lg" className="text-lg px-6 md:px-12 py-7 group max-w-full" asChild onClick={() => trackEvent("cta_bottom_assessment")}>
            <Link to="/beziehungsanalyse">
              Kostenlose Beziehungsanalyse starten
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <p className="font-body text-primary-foreground/40 text-sm mt-6">
            Über 2.000 Menschen haben bereits teilgenommen
          </p>
        </div>
      </div>
    </section>
  );
};

export default AssessmentCTA;
