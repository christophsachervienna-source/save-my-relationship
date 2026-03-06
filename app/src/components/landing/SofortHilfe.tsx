import { MessageCircle, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

const SofortHilfe = () => {
  return (
    <section className="pb-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Bridge text */}
        <div className="text-center py-12">
          <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
            No matter where you are right now — the first step is often the hardest.
            Here's something you can do{" "}
            <span className="text-foreground font-medium">right now</span>:
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Tip Section */}
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-premium border border-border border-l-4 border-l-urgent mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-urgent/10 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-urgent" />
              </div>
              <p className="font-body text-urgent text-sm uppercase tracking-[0.2em] font-medium">
                Immediate Help
              </p>
            </div>

            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-6">
              Before we start — a tip that helps right away:
            </h2>

            <div className="space-y-4 font-body text-muted-foreground text-base leading-relaxed">
              <p>
                If you're in a relationship crisis right now, you're
                probably making one crucial mistake: You're trying to{" "}
                <span className="text-foreground font-semibold">
                  convince
                </span>{" "}
                your partner. More talking, more explaining, more proving.
                But that creates pressure — and pressure creates resistance.
              </p>
              <p className="text-foreground font-semibold text-lg">
                What actually helps: Stop pushing. Give space.
              </p>
              <p>
                Not out of indifference — but from a place of strength. It's
                counterintuitive, but it's the first step that actually
                changes things.
              </p>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <div className="bg-[hsl(348,38%,28%)] rounded-2xl p-8 md:p-10 text-center border-t-4 border-t-urgent">
            <h3 className="font-display text-xl md:text-2xl text-primary-foreground mb-3">
              Need someone to talk to right now?
            </h3>
            <p className="font-body text-primary-foreground/60 mb-6">
              Message me directly on WhatsApp — I respond personally.
            </p>
            <Button
              variant="hero"
              size="lg"
              className="text-base px-6 sm:px-10 py-6 max-w-full group"
              asChild
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("cta_whatsapp")}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Message me on WhatsApp
              </a>
            </Button>
            <p className="font-body text-primary-foreground/40 text-sm mt-4">
              Free & no obligation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SofortHilfe;
