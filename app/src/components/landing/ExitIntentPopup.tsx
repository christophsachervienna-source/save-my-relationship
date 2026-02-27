import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { WHATSAPP_URL } from "@/lib/constants";

const SESSION_KEY = "exit_intent_shown";

const ExitIntentPopup = () => {
  const [open, setOpen] = useState(false);

  const shouldShow = useCallback(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return false;
    // Don't show if user already clicked a CTA (navigated to assessment/booking)
    if (sessionStorage.getItem("cta_clicked")) return false;
    return true;
  }, []);

  const show = useCallback(() => {
    if (!shouldShow()) return;
    sessionStorage.setItem(SESSION_KEY, "1");
    setOpen(true);
    trackEvent("exit_intent_shown");
  }, [shouldShow]);

  useEffect(() => {
    // Desktop: exit intent via mouseout at top of viewport
    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        show();
      }
    };

    // Mobile/fallback: scroll depth > 70% without CTA click
    let hasTriggeredScroll = false;
    const handleScroll = () => {
      if (hasTriggeredScroll) return;
      const scrollPercent =
        (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (scrollPercent > 0.7) {
        hasTriggeredScroll = true;
        show();
      }
    };

    document.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [show]);

  const handleCtaClick = () => {
    trackEvent("exit_intent_clicked");
    sessionStorage.setItem("cta_clicked", "1");
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm animate-fade-in" />
        <Dialog.Content className="fixed inset-0 z-[61] m-auto w-[90vw] max-w-md h-fit rounded-2xl bg-background p-8 shadow-premium animate-fade-up focus:outline-none">
          <Dialog.Close asChild>
            <button
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Schließen"
            >
              <X className="w-5 h-5" />
            </button>
          </Dialog.Close>

          <div className="text-center">
            <Dialog.Title className="font-display text-2xl md:text-3xl text-foreground mb-4">
              Du bist nicht allein.
            </Dialog.Title>
            <p className="font-body text-muted-foreground text-base leading-relaxed mb-8">
              Über 2.000 Menschen haben die kostenlose Beziehungsanalyse bereits
              gemacht. In nur 3 Minuten weißt du, wo ihr steht.
            </p>

            <div className="flex flex-col gap-3">
              <Button
                variant="hero"
                size="lg"
                className="w-full text-base py-6"
                asChild
                onClick={handleCtaClick}
              >
                <Link to="/beziehungsanalyse">Beziehungsanalyse starten</Link>
              </Button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 font-body text-forest-light hover:text-foreground text-sm font-medium transition-colors py-2"
                onClick={() => trackEvent("exit_intent_whatsapp_clicked")}
              >
                <MessageCircle className="w-4 h-4" />
                Oder schreib mir direkt auf WhatsApp
              </a>
              <Dialog.Close asChild>
                <button className="font-body text-muted-foreground hover:text-foreground text-sm transition-colors py-2">
                  Nicht jetzt
                </button>
              </Dialog.Close>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ExitIntentPopup;
