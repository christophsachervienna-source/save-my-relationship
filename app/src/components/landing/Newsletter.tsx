import { useState } from "react";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/lib/analytics";

const API_BASE = import.meta.env.VITE_API_BASE || "";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/newsletter-signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Failed");
      trackEvent("newsletter_signup");
      setSubmitted(true);
    } catch {
      setError("Etwas ist schiefgelaufen. Bitte versuche es erneut.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-24 bg-primary">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-7 h-7 text-gold" />
          </div>

          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-4">
            Wöchentliche Impulse für deine Beziehung
          </h2>
          <p className="font-body text-primary-foreground/60 text-lg mb-10 max-w-lg mx-auto">
            Jeden Montag ein konkreter Tipp, der dir hilft, deine Beziehung
            besser zu verstehen — direkt in dein Postfach.
          </p>

          {submitted ? (
            <div className="flex items-center justify-center gap-3 bg-primary-foreground/10 rounded-xl p-6">
              <CheckCircle2 className="w-6 h-6 text-gold shrink-0" />
              <p className="font-body text-primary-foreground text-base">
                Du bist dabei! Schau in dein Postfach — die erste Mail kommt am Montag.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="deine@email.de"
                aria-label="E-Mail-Adresse"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 py-6 text-base"
                required
              />
              <Button
                type="submit"
                variant="hero"
                size="lg"
                disabled={submitting || !email.trim()}
                className="px-8 group shrink-0"
              >
                {submitting ? "..." : "Anmelden"}
                {!submitting && (
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                )}
              </Button>
            </form>
          )}

          {error && (
            <p className="font-body text-red-300 text-sm mt-3">{error}</p>
          )}

          {!submitted && (
            <p className="font-body text-primary-foreground/30 text-sm mt-4">
              Kein Spam. Jederzeit abmeldbar. Kostenlos.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
