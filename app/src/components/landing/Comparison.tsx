import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, X, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const rows = [
  {
    alone: "Dieselben Muster wiederholen",
    coaching: "Muster erkennen und durchbrechen",
  },
  {
    alone: "Konflikte eskalieren weiter",
    coaching: "Konflikte konstruktiv lösen",
  },
  {
    alone: "Emotionale Distanz wächst",
    coaching: "Nähe und Verbindung aufbauen",
  },
  {
    alone: "Entscheidungen aus Angst treffen",
    coaching: "Klarheit und Stärke gewinnen",
  },
  {
    alone: "Monate oder Jahre im Kreis drehen",
    coaching: "Erste Veränderungen nach Wochen",
  },
];

const Comparison = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Der Unterschied
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Warum jetzt handeln?
          </h2>
        </div>

        {/* Desktop: side-by-side columns */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Alone column */}
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h3 className="font-display text-lg text-muted-foreground mb-6 text-center">
                Alleine weitermachen
              </h3>
              <ul className="space-y-4">
                {rows.map((row) => (
                  <li key={row.alone} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-muted-foreground/50 shrink-0 mt-0.5" />
                    <span className="font-body text-muted-foreground">
                      {row.alone}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coaching column */}
            <div className="rounded-2xl border border-accent/30 bg-accent/5 p-6 md:p-8">
              <h3 className="font-display text-lg text-accent mb-6 text-center">
                Mit Coaching
              </h3>
              <ul className="space-y-4">
                {rows.map((row) => (
                  <li key={row.coaching} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="font-body text-foreground">
                      {row.coaching}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              variant="hero"
              size="lg"
              className="text-base px-10 py-6 group"
              asChild
              onClick={() => trackEvent("cta_comparison_assessment")}
            >
              <Link to="/beziehungsanalyse">
                Bereit für Veränderung?
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
