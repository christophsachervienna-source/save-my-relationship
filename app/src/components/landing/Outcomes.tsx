import { TrendingUp, MessageCircle, Heart, Shield, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const outcomes = [
  {
    icon: MessageCircle,
    title: "Wieder echte Gespräche führen",
    description:
      "Statt Vorwürfe und Schweigen — offene, ehrliche Kommunikation, bei der sich beide gehört fühlen.",
  },
  {
    icon: Shield,
    title: "Vertrauen wieder aufbauen",
    description:
      "Schritt für Schritt eine neue Basis schaffen — nicht indem ihr die Vergangenheit vergisst, sondern indem ihr sie gemeinsam verarbeitet.",
  },
  {
    icon: Heart,
    title: "Nähe und Verbindung zurückgewinnen",
    description:
      "Die emotionale Distanz überwinden und wieder als Team zusammenwachsen — nicht als Mitbewohner.",
  },
  {
    icon: TrendingUp,
    title: "Klarheit über deinen Weg",
    description:
      "Ob zusammen bleiben oder getrennte Wege gehen — du triffst deine Entscheidung aus Stärke, nicht aus Angst.",
  },
  {
    icon: Sparkles,
    title: "Muster durchbrechen",
    description:
      "Die immer gleichen Konflikte erkennen und endlich anders reagieren — bewusst statt automatisch.",
  },
];

const Outcomes = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Ergebnisse
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Was du erwarten kannst
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Kein vages Versprechen — sondern konkrete Veränderungen, die du
            bereits nach den ersten Wochen spüren wirst.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {outcomes.map((outcome) => (
            <div
              key={outcome.title}
              className="flex gap-4 p-6 rounded-2xl bg-card border border-border hover:shadow-premium transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                <outcome.icon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-display text-lg text-foreground mb-2">
                  {outcome.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <Link
            to="/beziehungsanalyse"
            className="flex items-center justify-center p-6 rounded-2xl bg-primary border border-primary hover:shadow-premium transition-all duration-500 hover:-translate-y-1 group"
          >
            <div className="text-center">
              <h3 className="font-display text-lg text-primary-foreground mb-2">
                Bereit für den ersten Schritt?
              </h3>
              <p className="font-body text-primary-foreground/60 text-sm mb-4">
                Finde heraus, wo deine Beziehung steht.
              </p>
              <Button variant="hero" size="sm" className="group-hover:shadow-gold">
                Beziehungsanalyse starten
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Outcomes;
