import { ClipboardCheck, Mail, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Beziehungsanalyse ausfüllen",
    description: "Beantworte wenige gezielte Fragen über deine Beziehung – ehrlich und in deinem Tempo.",
  },
  {
    number: "02",
    icon: Mail,
    title: "Ergebnisse erhalten",
    description: "Du bekommst sofort eine persönliche Auswertung per E-Mail mit klaren Erkenntnissen.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Nächste Schritte gehen",
    description: "Mit konkreten Empfehlungen und der Möglichkeit, ein Coaching-Gespräch zu buchen.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-primary">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-gold text-sm uppercase tracking-[0.2em] mb-4">
            So einfach geht's
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
            In 3 Schritten zu mehr Klarheit
          </h2>
          <p className="font-body text-primary-foreground/70 text-lg">
            Kein langes Warten, keine Verpflichtungen. Finde heraus, wo du stehst.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="p-8 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm">
                <span className="font-display text-5xl text-gold/20 font-bold">
                  {step.number}
                </span>
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mt-4 mb-6">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display text-xl text-primary-foreground mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-primary-foreground/60 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-gold/30" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg" className="text-base px-12 py-6" asChild>
            <Link to="/beziehungsanalyse">Jetzt Beziehungsanalyse starten</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
