import { TrendingUp, MessageCircle, Heart, Shield, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const outcomes = [
  {
    icon: MessageCircle,
    title: "Have real conversations again",
    description:
      "Instead of blame and silence — open, honest communication where both of you feel heard.",
  },
  {
    icon: Shield,
    title: "Rebuild trust",
    description:
      "Build a new foundation step by step — not by forgetting the past, but by processing it together.",
  },
  {
    icon: Heart,
    title: "Regain closeness and connection",
    description:
      "Bridge the emotional distance and grow together as a team again — not as roommates.",
  },
  {
    icon: TrendingUp,
    title: "Clarity about your path",
    description:
      "Whether staying together or going separate ways — you make your decision from strength, not from fear.",
  },
  {
    icon: Sparkles,
    title: "Break the patterns",
    description:
      "Recognize the same recurring conflicts and finally respond differently — consciously instead of on autopilot.",
  },
];

const Outcomes = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Results
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            What you can expect
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            No vague promises — real, tangible changes you'll feel
            within the first few weeks.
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
            to="/assessment"
            className="flex items-center justify-center p-6 rounded-2xl bg-primary border border-primary hover:shadow-premium transition-all duration-500 hover:-translate-y-1 group"
          >
            <div className="text-center">
              <h3 className="font-display text-lg text-primary-foreground mb-2">
                Ready for the first step?
              </h3>
              <p className="font-body text-primary-foreground/60 text-sm mb-4">
                Find out where your relationship stands.
              </p>
              <Button variant="hero" size="sm" className="group-hover:shadow-gold">
                Start Relationship Assessment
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
