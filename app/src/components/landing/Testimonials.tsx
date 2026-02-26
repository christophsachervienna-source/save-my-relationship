import { Star, ArrowDown } from "lucide-react";

const testimonials = [
  {
    before: "Wir haben kaum noch geredet — jedes Gespräch endete im Streit.",
    after: "Wir reden endlich wieder miteinander — richtig und ehrlich.",
    name: "Anna M.",
    role: "Nach 8 Wochen Coaching",
    stars: 5,
  },
  {
    before: "Ich war skeptisch, ob sich überhaupt noch etwas ändern kann.",
    after: "Nach nur wenigen Wochen hat sich unsere Kommunikation komplett verändert. Absolut empfehlenswert.",
    name: "Thomas K.",
    role: "Nach 6 Wochen Coaching",
    stars: 5,
  },
  {
    before: "Ich fühlte mich allein mit meinen Problemen und wusste nicht weiter.",
    after: "Christoph gibt einem das Gefühl, dass Veränderung möglich ist — ohne zu urteilen.",
    name: "Sarah L.",
    role: "Nach 12 Wochen Coaching",
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="erfahrungen" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Stimmen meiner Klienten
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Was andere über die Zusammenarbeit sagen
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-8 rounded-2xl bg-background border border-border shadow-sm hover:shadow-premium transition-all duration-500"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Before */}
              <div className="mb-4">
                <span className="font-body text-xs uppercase tracking-wider text-muted-foreground">
                  Vorher:
                </span>
                <p className="font-body text-muted-foreground leading-relaxed mt-1 italic">
                  „{t.before}"
                </p>
              </div>

              {/* Divider with arrow */}
              <div className="flex items-center justify-center my-3">
                <ArrowDown className="w-4 h-4 text-accent" />
              </div>

              {/* After */}
              <div className="mb-6">
                <span className="font-body text-xs uppercase tracking-wider text-accent">
                  Nachher:
                </span>
                <p className="font-body text-foreground leading-relaxed mt-1 font-medium">
                  „{t.after}"
                </p>
              </div>

              <div>
                <p className="font-display text-foreground font-medium">
                  {t.name}
                </p>
                <p className="font-body text-muted-foreground text-sm">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
