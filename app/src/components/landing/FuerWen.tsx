import { CheckCircle2, XCircle } from "lucide-react";

const forYou = [
  "Du steckst in einer Beziehungskrise und willst aktiv etwas verändern",
  "Du bist bereit, ehrlich auf dich selbst zu schauen — auch wenn es unbequem wird",
  "Du bist Einzelperson und willst an dir arbeiten, auch ohne deinen Partner / deine Partnerin",
  "Du brauchst Klarheit: Bleiben oder gehen — aber aus Stärke, nicht aus Angst",
  "Du willst keine jahrelange Therapie, sondern einen konkreten Plan mit echten Ergebnissen",
];

const notForYou = [
  "Du suchst jemanden, der dir sagt, dass dein/e Partner/in schuld ist",
  "Du willst nichts an dir selbst verändern",
  "Du brauchst eine therapeutische Behandlung (z.B. bei Sucht, schweren Traumata oder psychischen Erkrankungen)",
];

const FuerWen = () => {
  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Passt es?
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Für wen ist dieses Coaching?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* For You */}
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="font-display text-xl text-foreground mb-6">
              Das Coaching ist für dich, wenn...
            </h3>
            <ul className="space-y-4">
              {forYou.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-forest-light shrink-0 mt-0.5" />
                  <span className="font-body text-muted-foreground text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not For You */}
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="font-display text-xl text-foreground mb-6">
              Das Coaching ist nicht für dich, wenn...
            </h3>
            <ul className="space-y-4">
              {notForYou.map((item) => (
                <li key={item} className="flex gap-3">
                  <XCircle className="w-5 h-5 text-muted-foreground/50 shrink-0 mt-0.5" />
                  <span className="font-body text-muted-foreground text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FuerWen;
