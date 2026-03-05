import { Heart, MessageCircleOff, ShieldAlert, HelpCircle } from "lucide-react";

const pains = [
  {
    icon: MessageCircleOff,
    title: "Ihr redet aneinander vorbei",
    description:
      "Gespräche enden in Streit oder Schweigen. Die Verbindung fühlt sich verloren an.",
  },
  {
    icon: ShieldAlert,
    title: "Vertrauen wurde verletzt",
    description:
      "Ob durch Untreue, Lügen oder Enttäuschung – das Fundament wackelt.",
  },
  {
    icon: Heart,
    title: "Die Nähe fehlt",
    description:
      "Emotional oder körperlich – ihr fühlt euch wie Mitbewohner statt Partner.",
  },
  {
    icon: HelpCircle,
    title: "Du weißt nicht mehr weiter",
    description:
      "Bleiben oder gehen? Die Unsicherheit lähmt dich – und belastet alles.",
  },
];

const PainPoints = () => {
  return (
    <section id="pain-points" className="pt-24 pb-0 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Erkennst du dich wieder?
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Wenn die Beziehung zur Belastung wird
          </h2>
          <p className="font-body text-muted-foreground text-lg">
            Viele Paare kämpfen mit denselben Herausforderungen. Eine
            Paarberatung kann helfen – du bist nicht allein.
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
