import { CheckCircle2, XCircle } from "lucide-react";

const forYou = [
  "You're in a relationship crisis and want to actively change things",
  "You're ready to take an honest look at yourself — even when it's uncomfortable",
  "You're an individual who wants to work on yourself, even without your partner",
  "You need clarity: Stay or leave — but from a place of strength, not fear",
  "You don't want years of therapy — you want a concrete plan with real results",
];

const notForYou = [
  "You're looking for someone to tell you it's all your partner's fault",
  "You don't want to change anything about yourself",
  "You need clinical treatment (e.g., for addiction, severe trauma, or mental health conditions)",
];

const FuerWen = () => {
  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Is it a fit?
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Who is this coaching for?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* For You */}
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="font-display text-xl text-foreground mb-6">
              This coaching is for you if...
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
              This coaching is not for you if...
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
