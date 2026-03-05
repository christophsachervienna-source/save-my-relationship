import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-couple.jpg";
import { trackEvent } from "@/lib/analytics";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Glückliches Paar im Park"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="max-w-2xl">
          <p className="font-body text-gold text-sm uppercase tracking-[0.25em] mb-6 animate-fade-in">
            Christoph Sacher · Paartherapie & Beziehungscoaching
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6 animate-fade-up">
            Deine Beziehung verdient{" "}
            <span className="text-gradient-gold italic">eine echte Chance.</span>
          </h1>
          <p className="font-body text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Paarberatung & Coaching für Paare in der Krise. Finde in 3 Minuten heraus, wo
            deine Beziehung steht – und erhalte sofort konkrete Schritte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button variant="hero" size="lg" className="text-base px-10 py-6" asChild onClick={() => trackEvent("cta_hero_assessment")}>
              <Link to="/beziehungsanalyse">Kostenlose Beziehungsanalyse starten</Link>
            </Button>
            <Button variant="heroOutline" size="lg" className="text-base px-10 py-6" asChild>
              <a href="#pain-points">Mehr erfahren</a>
            </Button>
          </div>
          <p className="font-body text-primary-foreground/50 text-sm mt-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            ✓ Kostenlos · ✓ Anonym · ✓ Sofortige Ergebnisse
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
