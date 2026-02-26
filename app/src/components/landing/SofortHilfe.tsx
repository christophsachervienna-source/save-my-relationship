import { MessageCircle, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "4367762037179";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hallo Christoph, ich bin gerade in einer schwierigen Situation mit meiner Beziehung und brauche Hilfe."
);

const SofortHilfe = () => {
  return (
    <section className="pb-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Bridge text */}
        <div className="text-center py-12">
          <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
            Egal wo du gerade stehst — der erste Schritt ist oft der schwerste.
            Hier ist etwas, das du{" "}
            <span className="text-foreground font-medium">sofort</span> tun
            kannst:
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Tip Section */}
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-premium border border-border mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-gold" />
              </div>
              <p className="font-body text-accent text-sm uppercase tracking-[0.2em]">
                Sofort-Hilfe
              </p>
            </div>

            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-6">
              Bevor wir starten — ein Tipp, der sofort hilft:
            </h2>

            <div className="space-y-4 font-body text-muted-foreground text-base leading-relaxed">
              <p>
                Wenn du gerade in einer Beziehungskrise steckst, machst du
                wahrscheinlich einen entscheidenden Fehler: Du versuchst,
                deinen Partner / deine Partnerin zu{" "}
                <span className="text-foreground font-semibold">
                  überzeugen
                </span>
                . Mehr reden, mehr erklären, mehr beweisen. Aber das erzeugt
                Druck — und Druck erzeugt Gegendruck.
              </p>
              <p className="text-foreground font-semibold text-lg">
                Was stattdessen hilft: Hör auf zu drängen. Gib Raum.
              </p>
              <p>
                Nicht aus Gleichgültigkeit — sondern aus Stärke. Das ist
                kontraintuitiv, aber es ist der erste Schritt, der wirklich
                etwas verändert.
              </p>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <div className="bg-primary rounded-2xl p-8 md:p-10 text-center">
            <h3 className="font-display text-xl md:text-2xl text-primary-foreground mb-3">
              Du brauchst jetzt sofort jemanden zum Reden?
            </h3>
            <p className="font-body text-primary-foreground/60 mb-6">
              Schreib mir direkt auf WhatsApp — ich antworte persönlich.
            </p>
            <Button
              variant="hero"
              size="lg"
              className="text-base px-10 py-6 group"
              asChild
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Auf WhatsApp schreiben
              </a>
            </Button>
            <p className="font-body text-primary-foreground/40 text-sm mt-4">
              Kostenlos & unverbindlich
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SofortHilfe;
