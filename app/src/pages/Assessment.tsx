import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  MessageCircle,
  Shield,
  Mail,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface Question {
  id: number;
  category: "communication" | "intimacy" | "trust";
  text: string;
  options: { value: string; label: string; score: number }[];
}

const questions: Question[] = [
  // Communication (4 questions)
  {
    id: 1,
    category: "communication",
    text: "Wie oft sprecht ihr offen über eure Gefühle?",
    options: [
      { value: "1", label: "Kaum bis gar nicht", score: 1 },
      { value: "2", label: "Selten, nur bei Problemen", score: 2 },
      { value: "3", label: "Ab und zu, wenn es passt", score: 3 },
      { value: "4", label: "Regelmäßig und offen", score: 4 },
    ],
  },
  {
    id: 2,
    category: "communication",
    text: "Wie löst ihr typischerweise Konflikte?",
    options: [
      { value: "1", label: "Einer schweigt, der andere explodiert", score: 1 },
      { value: "2", label: "Wir streiten laut und verletzend", score: 2 },
      { value: "3", label: "Wir versuchen zu reden, drehen uns aber im Kreis", score: 3 },
      { value: "4", label: "Wir finden meistens eine Lösung zusammen", score: 4 },
    ],
  },
  {
    id: 3,
    category: "communication",
    text: "Fühlst du dich von deinem Partner / deiner Partnerin gehört?",
    options: [
      { value: "1", label: "Nein, ich fühle mich oft ignoriert", score: 1 },
      { value: "2", label: "Manchmal, aber nicht genug", score: 2 },
      { value: "3", label: "Meistens schon", score: 3 },
      { value: "4", label: "Ja, wir hören einander wirklich zu", score: 4 },
    ],
  },
  {
    id: 4,
    category: "communication",
    text: "Wie reagierst du, wenn dein/e Partner/in etwas anspricht, das dich stört?",
    options: [
      { value: "1", label: "Ich gehe sofort in die Defensive", score: 1 },
      { value: "2", label: "Ich werde still und ziehe mich zurück", score: 2 },
      { value: "3", label: "Ich versuche zuzuhören, finde es aber schwer", score: 3 },
      { value: "4", label: "Ich höre aktiv zu und versuche zu verstehen", score: 4 },
    ],
  },
  // Intimacy (3 questions)
  {
    id: 5,
    category: "intimacy",
    text: "Wie würdest du die emotionale Nähe in eurer Beziehung beschreiben?",
    options: [
      { value: "1", label: "Wir fühlen uns wie Fremde", score: 1 },
      { value: "2", label: "Die Verbindung ist schwächer geworden", score: 2 },
      { value: "3", label: "Grundsätzlich da, aber ausbaufähig", score: 3 },
      { value: "4", label: "Wir sind emotional eng verbunden", score: 4 },
    ],
  },
  {
    id: 6,
    category: "intimacy",
    text: "Wie oft zeigt ihr euch gegenseitig Zuneigung im Alltag?",
    options: [
      { value: "1", label: "Fast nie", score: 1 },
      { value: "2", label: "Selten, nur wenn es ‚nötig' ist", score: 2 },
      { value: "3", label: "Manchmal, könnte aber mehr sein", score: 3 },
      { value: "4", label: "Regelmäßig – kleine Gesten gehören dazu", score: 4 },
    ],
  },
  {
    id: 7,
    category: "intimacy",
    text: "Verbringt ihr bewusst Quality Time miteinander?",
    options: [
      { value: "1", label: "Nein, jeder lebt sein eigenes Leben", score: 1 },
      { value: "2", label: "Sehr selten, der Alltag frisst alles auf", score: 2 },
      { value: "3", label: "Wir versuchen es, aber es klappt nicht immer", score: 3 },
      { value: "4", label: "Ja, das ist uns wichtig und wir tun es regelmäßig", score: 4 },
    ],
  },
  // Trust (4 questions)
  {
    id: 8,
    category: "trust",
    text: "Wie sehr vertraust du deinem Partner / deiner Partnerin?",
    options: [
      { value: "1", label: "Kaum noch – es gab zu viele Enttäuschungen", score: 1 },
      { value: "2", label: "Wenig – ich bin oft misstrauisch", score: 2 },
      { value: "3", label: "Grundsätzlich ja, aber mit Vorbehalten", score: 3 },
      { value: "4", label: "Voll und ganz", score: 4 },
    ],
  },
  {
    id: 9,
    category: "trust",
    text: "Kannst du in der Beziehung verletzlich sein?",
    options: [
      { value: "1", label: "Nein, das fühlt sich zu unsicher an", score: 1 },
      { value: "2", label: "Ich versuche es, habe aber Angst", score: 2 },
      { value: "3", label: "Manchmal, wenn die Situation passt", score: 3 },
      { value: "4", label: "Ja, ich kann mich zeigen wie ich bin", score: 4 },
    ],
  },
  {
    id: 10,
    category: "trust",
    text: "Fühlst du dich in der Beziehung sicher und geborgen?",
    options: [
      { value: "1", label: "Nein, ich lebe in ständiger Unsicherheit", score: 1 },
      { value: "2", label: "Nicht wirklich", score: 2 },
      { value: "3", label: "Teils-teils", score: 3 },
      { value: "4", label: "Ja, absolut", score: 4 },
    ],
  },
  {
    id: 11,
    category: "trust",
    text: "Wie geht ihr mit den Bedürfnissen des anderen um?",
    options: [
      { value: "1", label: "Wir kennen sie nicht einmal", score: 1 },
      { value: "2", label: "Wir wissen davon, gehen aber kaum darauf ein", score: 2 },
      { value: "3", label: "Wir versuchen es, stoßen aber an Grenzen", score: 3 },
      { value: "4", label: "Wir nehmen sie ernst und handeln danach", score: 4 },
    ],
  },
];

const EMAIL_CAPTURE_AFTER_QUESTION = 5; // Show email capture after question index 5 (6th question)

const categoryInfo = {
  communication: { label: "Kommunikation", icon: MessageCircle, color: "text-accent" },
  intimacy: { label: "Nähe & Intimität", icon: Heart, color: "text-gold" },
  trust: { label: "Vertrauen & Sicherheit", icon: Shield, color: "text-forest-light" },
};

const API_BASE = "";

const STORAGE_KEY = "assessment_state";

const getCategoryTip = (category: "communication" | "intimacy" | "trust", score: number): string => {
  if (category === "communication") {
    if (score < 35) return "Versucht eine Regel einzuführen: 10 Minuten am Tag nur zuhören, ohne zu antworten.";
    if (score < 55) return "Nehmt euch vor, bei Konflikten zuerst die Position des anderen in eigenen Worten zusammenzufassen.";
    if (score < 75) return "Führt ein wöchentliches 'Check-in' ein, bei dem ihr offen über eure Woche sprecht.";
    return "Weiter so — achtet darauf, diese Basis aktiv zu pflegen.";
  }
  if (category === "intimacy") {
    if (score < 35) return "Beginnt mit einer kleinen täglichen Geste — ein bewusstes 'Wie geht's dir?' kann den Anfang machen.";
    if (score < 55) return "Plant bewusst einen gemeinsamen Abend pro Woche — ohne Handy.";
    if (score < 75) return "Probiert etwas Neues zusammen aus — gemeinsame Erlebnisse stärken die Verbindung.";
    return "Eure Nähe ist spürbar. Achtet darauf, sie auch im stressigen Alltag zu bewahren.";
  }
  // trust
  if (score < 35) return "Vertrauensaufbau beginnt mit kleinen, verlässlichen Versprechen — haltet sie konsequent ein.";
  if (score < 55) return "Sprecht offen über eure Unsicherheiten — Verletzlichkeit zeigen stärkt die Verbindung.";
  if (score < 75) return "Achtet darauf, dem anderen bewusst den Benefit of the Doubt zu geben.";
  return "Weiter so — achtet darauf, diese Basis aktiv zu pflegen.";
};

const Assessment = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [sendingResults, setSendingResults] = useState(false);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Restore state from sessionStorage on mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const state = JSON.parse(saved);
        if (state.answers) setAnswers(state.answers);
        if (typeof state.currentQuestion === "number") setCurrentQuestion(state.currentQuestion);
        if (state.email) setEmail(state.email);
        if (state.emailSubmitted) setEmailSubmitted(state.emailSubmitted);
        if (state.showEmailCapture) setShowEmailCapture(state.showEmailCapture);
      }
    } catch {
      // Ignore corrupted storage
    }
    trackEvent("assessment_start");
  }, []);

  // Persist state to sessionStorage on changes
  useEffect(() => {
    if (showResults) {
      sessionStorage.removeItem(STORAGE_KEY);
      return;
    }
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ answers, currentQuestion, email, emailSubmitted, showEmailCapture })
      );
    } catch {
      // Storage full or unavailable
    }
  }, [answers, currentQuestion, email, emailSubmitted, showEmailCapture, showResults]);

  // Cleanup auto-advance timeout on unmount
  useEffect(() => {
    return () => {
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    };
  }, []);

  const totalSteps = questions.length + 1; // +1 for email capture step
  const effectiveStep = currentQuestion > EMAIL_CAPTURE_AFTER_QUESTION
    ? currentQuestion + 1
    : currentQuestion;
  const progress = showEmailCapture
    ? ((EMAIL_CAPTURE_AFTER_QUESTION + 1.5) / totalSteps) * 100
    : ((effectiveStep + 1) / totalSteps) * 100;

  const question = questions[currentQuestion];
  const catInfo = categoryInfo[question.category];
  const CatIcon = catInfo.icon;

  const handleNext = () => {
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
    setDirection("forward");

    // Show email capture after the designated question
    if (currentQuestion === EMAIL_CAPTURE_AFTER_QUESTION && !emailSubmitted) {
      setShowEmailCapture(true);
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      handleShowResults();
    }
  };

  // Store latest handleNext in a ref so the auto-advance timeout always calls the current version
  const handleNextRef = useRef(handleNext);
  handleNextRef.current = handleNext;

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));

    // Auto-advance after 400ms, except on the last question
    if (currentQuestion < questions.length - 1) {
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = setTimeout(() => {
        handleNextRef.current();
      }, 400);
    }
  };

  const handleEmailSubmit = () => {
    if (!email.trim() || !email.includes("@")) return;
    trackEvent("assessment_email_captured");

    // Fire-and-forget: capture lead immediately (does not block quiz flow)
    fetch(`${API_BASE}/api/assessment-email-capture`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim() }),
    }).catch(() => {});

    setEmailSubmitted(true);
    setShowEmailCapture(false);
    setCurrentQuestion((prev) => prev + 1);
  };

  const handleBack = () => {
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
    setDirection("back");

    if (showEmailCapture) {
      setShowEmailCapture(false);
      return;
    }
    if (currentQuestion === EMAIL_CAPTURE_AFTER_QUESTION + 1 && emailSubmitted) {
      // Going back from Q7 skips email capture (already done)
      setCurrentQuestion((prev) => prev - 1);
      return;
    }
    if (currentQuestion > 0) setCurrentQuestion((prev) => prev - 1);
  };

  const getResults = () => {
    const categories = { communication: 0, intimacy: 0, trust: 0 };
    const counts = { communication: 0, intimacy: 0, trust: 0 };

    questions.forEach((q) => {
      const answer = answers[q.id];
      if (answer) {
        const option = q.options.find((o) => o.value === answer);
        if (option) {
          categories[q.category] += option.score;
          counts[q.category]++;
        }
      }
    });

    const categoryScores = {
      communication: counts.communication > 0 ? (categories.communication / (counts.communication * 4)) * 100 : 0,
      intimacy: counts.intimacy > 0 ? (categories.intimacy / (counts.intimacy * 4)) * 100 : 0,
      trust: counts.trust > 0 ? (categories.trust / (counts.trust * 4)) * 100 : 0,
    };

    const totalScore = (categoryScores.communication + categoryScores.intimacy + categoryScores.trust) / 3;

    return { categoryScores, totalScore };
  };

  const getScoreLabel = (score: number) => {
    if (score < 35) return { label: "Kritisch", description: "Hier liegt dringender Handlungsbedarf." };
    if (score < 55) return { label: "Angespannt", description: "Es gibt deutliche Herausforderungen." };
    if (score < 75) return { label: "Ausbaufähig", description: "Gute Basis, aber Potenzial nach oben." };
    return { label: "Stark", description: "Ihr seid auf einem guten Weg!" };
  };

  const getZoneMessage = (score: number) => {
    if (score < 35) {
      return {
        headline: "Deine Beziehung steht auf der Kippe.",
        body: "Ohne Veränderung wird sich die Situation in den nächsten Wochen weiter verschärfen. Aber du bist hier — das zeigt, dass du bereit bist. Jetzt zählt jeder Tag.",
        cta: "Lass uns diese Woche noch sprechen",
        ctaSub: "Sofort-Termin sichern — ich melde mich innerhalb von 24 Stunden bei dir.",
        urgency: "critical" as const,
      };
    }
    if (score < 55) {
      return {
        headline: "Es gibt ernste Risse — aber die Grundlage ist noch da.",
        body: "Die Probleme werden sich ohne aktives Handeln nicht von alleine lösen. Du brauchst jetzt einen klaren nächsten Schritt.",
        cta: "Kostenloses Erstgespräch buchen",
        ctaSub: "15 Minuten, die den Unterschied machen können.",
        urgency: "high" as const,
      };
    }
    if (score < 75) {
      return {
        headline: "Eure Beziehung hat Potenzial — lass uns daran arbeiten.",
        body: "Du hast es früh erkannt. Das ist deine Chance. Viele warten, bis es zu spät ist. Du nicht. Das ist bereits ein Zeichen von Stärke.",
        cta: "Erstgespräch vereinbaren",
        ctaSub: "Gemeinsam finden wir heraus, wie ihr euer Potenzial voll ausschöpft.",
        urgency: "moderate" as const,
      };
    }
    return {
      headline: "Ihr seid auf einem guten Weg — lasst uns ihn festigen.",
      body: "Eure Beziehung zeigt Stärke. Ein Coaching kann euch helfen, das Level zu halten und weiter zu wachsen.",
      cta: "Coaching-Gespräch buchen",
      ctaSub: "Für Paare, die das Beste aus ihrer Beziehung herausholen wollen.",
      urgency: "low" as const,
    };
  };

  const handleShowResults = async () => {
    const { totalScore: score } = getResults();
    trackEvent("assessment_completed", { score: String(Math.round(score)) });
    setShowResults(true);

    // Send results via email if we have an email address
    if (email.trim()) {
      const { categoryScores, totalScore } = getResults();

      // Build detailed Q&A array for the results email
      const detailedAnswers = questions.map((q) => {
        const answerValue = answers[q.id];
        const selectedOption = q.options.find((o) => o.value === answerValue);
        return {
          questionId: q.id,
          category: q.category,
          questionText: q.text,
          selectedLabel: selectedOption?.label || "Keine Antwort",
          score: selectedOption?.score || 0,
          maxScore: 4,
        };
      });

      setSendingResults(true);
      try {
        await fetch(`${API_BASE}/api/assessment-results`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            totalScore: Math.round(totalScore),
            categoryScores: {
              communication: Math.round(categoryScores.communication),
              intimacy: Math.round(categoryScores.intimacy),
              trust: Math.round(categoryScores.trust),
            },
            zone: getScoreLabel(totalScore).label,
            detailedAnswers,
          }),
        });
      } catch {
        // Silently fail — results are shown on screen regardless
      } finally {
        setSendingResults(false);
      }
    }
  };

  // Email capture step
  if (showEmailCapture) {
    return (
      <div className="min-h-screen bg-background">
        <div className="bg-primary py-8">
          <div className="container mx-auto px-6">
            <button
              onClick={() => navigate("/")}
              className="font-body text-primary-foreground/60 hover:text-primary-foreground text-sm mb-4 flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Zurück
            </button>
            <p className="font-body text-gold text-sm uppercase tracking-[0.25em] mb-2">
              Beziehungsanalyse
  </p>
            <h1 className="font-display text-2xl md:text-3xl text-primary-foreground">
              Finde heraus, wo deine Beziehung steht
            </h1>
          </div>
        </div>

        <div className="container mx-auto px-6 py-6 max-w-2xl">
          <Progress value={progress} className="h-2" />
        </div>

        <div className="container mx-auto px-6 py-8 max-w-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-gold" />
            </div>
            <h2 className="font-display text-xl md:text-2xl text-foreground mb-4">
              Fast geschafft — noch ein paar Fragen.
            </h2>
            <p className="font-body text-muted-foreground text-base leading-relaxed max-w-md mx-auto">
              Gib deine E-Mail-Adresse ein, damit wir dir dein persönliches
              Ergebnis mit konkreten Empfehlungen zuschicken können.
            </p>
          </div>

          <div className="max-w-sm mx-auto space-y-4">
            <Input
              type="email"
              placeholder="deine@email.de"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && email.trim() && email.includes("@")) handleEmailSubmit();
              }}
              className="text-center text-base py-6"
              autoFocus
            />
            <Button
              variant="hero"
              size="lg"
              onClick={handleEmailSubmit}
              disabled={!email.trim() || !email.includes("@")}
              className="w-full"
            >
              Weiter
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="flex items-center justify-start mt-10">
            <Button variant="ghost" onClick={handleBack} className="font-body">
              <ArrowLeft className="w-4 h-4 mr-2" /> Zurück
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Results view
  if (showResults) {
    const { categoryScores, totalScore } = getResults();
    const overall = getScoreLabel(totalScore);
    const zone = getZoneMessage(totalScore);

    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-primary py-8">
          <div className="container mx-auto px-6 text-center">
            <p className="font-body text-gold text-sm uppercase tracking-[0.25em] mb-2">
              Dein Ergebnis
            </p>
            <h1 className="font-display text-3xl md:text-4xl text-primary-foreground">
              Beziehungsanalyse
  </h1>
          </div>
        </div>

        <div className="container mx-auto px-6 py-16 max-w-2xl">
          {/* Overall Score */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-gold mb-6">
              <span className="font-display text-4xl text-primary-foreground font-bold">
                {Math.round(totalScore)}%
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-2">
              {overall.label}
            </h2>
            <p className="font-body text-muted-foreground text-lg">{overall.description}</p>
          </div>

          {/* Category Breakdown */}
          <div className="space-y-6 mb-12">
            {(Object.entries(categoryScores) as [keyof typeof categoryInfo, number][]).map(
              ([key, score]) => {
                const info = categoryInfo[key];
                const Icon = info.icon;
                const scoreInfo = getScoreLabel(score);
                const tip = getCategoryTip(key, score);
                return (
                  <div key={key} className="bg-card rounded-xl p-6 shadow-premium">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className={`w-5 h-5 ${info.color}`} />
                      <h3 className="font-display text-lg text-foreground">{info.label}</h3>
                      <span className="ml-auto font-body text-sm font-semibold text-muted-foreground">
                        {Math.round(score)}%
                      </span>
                    </div>
                    <Progress value={score} className="h-2 mb-2" />
                    <p className="font-body text-sm text-muted-foreground">
                      <span className="font-semibold">{scoreInfo.label}</span> – {scoreInfo.description}
                    </p>
                    <p className="font-body text-sm text-foreground/70 mt-2 italic">
                      {tip}
                    </p>
                  </div>
                );
              }
            )}
          </div>

          {/* Zone-specific CTA */}
          <div className="bg-primary rounded-xl p-8 text-center mb-8">
            {zone.urgency === "critical" && (
              <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-200 px-4 py-2 rounded-full text-sm font-body mb-4">
                <AlertTriangle className="w-4 h-4" />
                Dringend
              </div>
            )}
            {zone.urgency === "high" && (
              <div className="inline-flex items-center gap-2 bg-gold/20 text-gold-light px-4 py-2 rounded-full text-sm font-body mb-4">
                <Clock className="w-4 h-4" />
                Jetzt handeln
              </div>
            )}
            <h3 className="font-display text-2xl text-primary-foreground mb-4">
              {zone.headline}
            </h3>
            <p className="font-body text-primary-foreground/70 mb-6 leading-relaxed">
              {zone.body}
            </p>
            <Button
              variant="hero"
              size="lg"
              className={`text-lg px-6 sm:px-12 py-7 max-w-full whitespace-normal group ${
                zone.urgency === "critical" ? "animate-pulse" : ""
              }`}
              asChild
            >
              <Link
                to={`/booking${zone.urgency === "critical" ? "?urgency=critical" : ""}`}
              >
                {zone.cta}
                <ArrowRight className="w-5 h-5 ml-2 shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <p className="font-body text-primary-foreground/50 text-sm mt-4">
              {zone.ctaSub}
            </p>
            <a
              href="https://wa.me/4367762037179?text=Hallo%20Christoph%2C%20ich%20habe%20gerade%20die%20Beziehungsanalyse%20gemacht%20und%20w%C3%BCrde%20gerne%20mit%20dir%20dar%C3%BCber%20sprechen."
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-primary-foreground/50 hover:text-primary-foreground/70 text-sm mt-3 inline-block transition-colors underline underline-offset-2"
            >
              Oder schreib mir direkt auf WhatsApp
            </a>
          </div>

          {sendingResults && (
            <p className="text-center font-body text-muted-foreground text-sm mb-4">
              Ergebnisse werden per E-Mail gesendet...
            </p>
          )}

          <div className="text-center">
            <button
              onClick={() => navigate("/")}
              className="font-body text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              ← Zurück zur Startseite
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Question view
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-8">
        <div className="container mx-auto px-6">
          <button
            onClick={() => navigate("/")}
            className="font-body text-primary-foreground/60 hover:text-primary-foreground text-sm mb-4 flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück
          </button>
          <p className="font-body text-gold text-sm uppercase tracking-[0.25em] mb-2">
            Beziehungsanalyse
</p>
          <h1 className="font-display text-2xl md:text-3xl text-primary-foreground">
            Finde heraus, wo deine Beziehung steht
          </h1>
        </div>
      </div>

      {/* Progress */}
      <div className="container mx-auto px-6 py-6 max-w-2xl">
        <div className="flex items-center justify-between mb-2">
          <span className="font-body text-sm text-muted-foreground">
            Frage {currentQuestion + 1} von {questions.length}
          </span>
          <div className="flex items-center gap-2">
            <CatIcon className={`w-4 h-4 ${catInfo.color}`} />
            <span className="font-body text-sm text-muted-foreground">{catInfo.label}</span>
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question with slide animation */}
      <div
        key={currentQuestion}
        className={`container mx-auto px-6 py-8 max-w-2xl ${
          direction === "forward" ? "animate-slide-forward" : "animate-slide-back"
        }`}
      >
        <h2 className="font-display text-xl md:text-2xl text-foreground mb-8 leading-snug">
          {question.text}
        </h2>

        <RadioGroup
          value={answers[question.id] || ""}
          onValueChange={handleAnswer}
          className="space-y-3"
        >
          {question.options.map((option) => (
            <label
              key={option.value}
              className={`flex items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                answers[question.id] === option.value
                  ? "border-accent bg-accent/5 shadow-md"
                  : "border-border hover:border-accent/40 hover:bg-card"
              }`}
            >
              <RadioGroupItem value={option.value} id={`q${question.id}-${option.value}`} />
              <Label
                htmlFor={`q${question.id}-${option.value}`}
                className="font-body text-foreground cursor-pointer flex-1 text-base"
              >
                {option.label}
              </Label>
            </label>
          ))}
        </RadioGroup>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentQuestion === 0}
            className="font-body"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Zurück
          </Button>
          <Button
            variant="hero"
            onClick={handleNext}
            disabled={!answers[question.id]}
            className="px-8"
          >
            {currentQuestion === questions.length - 1 ? "Ergebnis anzeigen" : "Weiter"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
