import { Star, ArrowDown } from "lucide-react";

const testimonials = [
  {
    before: "We had barely been talking — every conversation ended in a fight.",
    after: "We're finally talking to each other again — really and honestly.",
    name: "Anna M.",
    role: "After 8 weeks of coaching",
    stars: 5,
  },
  {
    before: "I was skeptical whether anything could even change at this point.",
    after: "After just a few weeks, our communication completely transformed. Absolutely recommended.",
    name: "Thomas K.",
    role: "After 6 weeks of coaching",
    stars: 5,
  },
  {
    before: "I felt alone with my problems and didn't know what to do.",
    after: "Christoph makes you feel that change is possible — without judgment.",
    name: "Sarah L.",
    role: "After 12 weeks of coaching",
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="erfahrungen" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Client Testimonials
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            What Others Say About Working Together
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
                  Before:
                </span>
                <p className="font-body text-muted-foreground leading-relaxed mt-1 italic">
                  "{t.before}"
                </p>
              </div>

              {/* Divider with arrow */}
              <div className="flex items-center justify-center my-3">
                <ArrowDown className="w-4 h-4 text-accent" />
              </div>

              {/* After */}
              <div className="mb-6">
                <span className="font-body text-xs uppercase tracking-wider text-accent">
                  After:
                </span>
                <p className="font-body text-foreground leading-relaxed mt-1 font-medium">
                  "{t.after}"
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
