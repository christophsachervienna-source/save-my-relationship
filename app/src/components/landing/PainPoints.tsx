import { Heart, MessageCircleOff, ShieldAlert, HelpCircle } from "lucide-react";

const pains = [
  {
    icon: MessageCircleOff,
    title: "You're talking past each other",
    description:
      "Conversations end in arguments or silence. The connection feels lost.",
  },
  {
    icon: ShieldAlert,
    title: "Trust has been broken",
    description:
      "Whether through infidelity, lies, or disappointment — the foundation is shaking.",
  },
  {
    icon: Heart,
    title: "The closeness is gone",
    description:
      "Emotionally or physically — you feel more like roommates than partners.",
  },
  {
    icon: HelpCircle,
    title: "You don't know what to do anymore",
    description:
      "Stay or leave? The uncertainty is paralyzing you — and weighing on everything.",
  },
];

const PainPoints = () => {
  return (
    <section id="pain-points" className="pt-24 pb-0 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Does this sound familiar?
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            When your relationship becomes a burden
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Many couples struggle with the same challenges. Couples counseling
            can help — you're not alone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pains.map((pain, index) => (
            <div
              key={pain.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:shadow-premium transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <pain.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-lg text-foreground mb-3">
                {pain.title}
              </h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                {pain.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
