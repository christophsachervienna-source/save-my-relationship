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
    text: "How often do you openly talk about your feelings?",
    options: [
      { value: "1", label: "Hardly ever or not at all", score: 1 },
      { value: "2", label: "Rarely, only when there's a problem", score: 2 },
      { value: "3", label: "Sometimes, when the moment feels right", score: 3 },
      { value: "4", label: "Regularly and openly", score: 4 },
    ],
  },
  {
    id: 2,
    category: "communication",
    text: "How do you typically resolve conflicts?",
    options: [
      { value: "1", label: "One shuts down, the other explodes", score: 1 },
      { value: "2", label: "We argue loudly and say hurtful things", score: 2 },
      { value: "3", label: "We try to talk, but end up going in circles", score: 3 },
      { value: "4", label: "We usually find a solution together", score: 4 },
    ],
  },
  {
    id: 3,
    category: "communication",
    text: "Do you feel heard by your partner?",
    options: [
      { value: "1", label: "No, I often feel ignored", score: 1 },
      { value: "2", label: "Sometimes, but not enough", score: 2 },
      { value: "3", label: "Most of the time", score: 3 },
      { value: "4", label: "Yes, we truly listen to each other", score: 4 },
    ],
  },
  {
    id: 4,
    category: "communication",
    text: "How do you react when your partner brings up something that bothers you?",
    options: [
      { value: "1", label: "I immediately get defensive", score: 1 },
      { value: "2", label: "I go quiet and withdraw", score: 2 },
      { value: "3", label: "I try to listen, but find it hard", score: 3 },
      { value: "4", label: "I actively listen and try to understand", score: 4 },
    ],
  },
  // Intimacy (3 questions)
  {
    id: 5,
    category: "intimacy",
    text: "How would you describe the emotional closeness in your relationship?",
    options: [
      { value: "1", label: "We feel like strangers", score: 1 },
      { value: "2", label: "The connection has grown weaker", score: 2 },
      { value: "3", label: "It's there, but could be stronger", score: 3 },
      { value: "4", label: "We're emotionally close and connected", score: 4 },
    ],
  },
  {
    id: 6,
    category: "intimacy",
    text: "How often do you show each other affection in everyday life?",
    options: [
      { value: "1", label: "Almost never", score: 1 },
      { value: "2", label: "Rarely, only when it feels 'necessary'", score: 2 },
      { value: "3", label: "Sometimes, but it could be more", score: 3 },
      { value: "4", label: "Regularly — small gestures are part of our routine", score: 4 },
    ],
  },
  {
    id: 7,
    category: "intimacy",
    text: "Do you intentionally spend quality time together?",
    options: [
      { value: "1", label: "No, we each live our own life", score: 1 },
      { value: "2", label: "Very rarely — everyday life takes over", score: 2 },
      { value: "3", label: "We try, but it doesn't always work out", score: 3 },
      { value: "4", label: "Yes, it matters to us and we do it regularly", score: 4 },
    ],
  },
  // Trust (4 questions)
  {
    id: 8,
    category: "trust",
    text: "How much do you trust your partner?",
    options: [
      { value: "1", label: "Barely — there have been too many disappointments", score: 1 },
      { value: "2", label: "Not much — I'm often suspicious", score: 2 },
      { value: "3", label: "Generally yes, but with reservations", score: 3 },
      { value: "4", label: "Completely", score: 4 },
    ],
  },
  {
    id: 9,
    category: "trust",
    text: "Can you be vulnerable in your relationship?",
    options: [
      { value: "1", label: "No, it feels too unsafe", score: 1 },
      { value: "2", label: "I try, but I'm afraid", score: 2 },
      { value: "3", label: "Sometimes, when the situation feels right", score: 3 },
      { value: "4", label: "Yes, I can show up as I truly am", score: 4 },
    ],
  },
  {
    id: 10,
    category: "trust",
    text: "Do you feel safe and secure in your relationship?",
    options: [
      { value: "1", label: "No, I live in constant uncertainty", score: 1 },
      { value: "2", label: "Not really", score: 2 },
      { value: "3", label: "Partly", score: 3 },
      { value: "4", label: "Yes, absolutely", score: 4 },
    ],
  },
  {
    id: 11,
    category: "trust",
    text: "How do you handle each other's needs?",
    options: [
      { value: "1", label: "We don't even know what they are", score: 1 },
      { value: "2", label: "We're aware of them, but rarely address them", score: 2 },
      { value: "3", label: "We try, but keep hitting walls", score: 3 },
      { value: "4", label: "We take them seriously and act on them", score: 4 },
    ],
  },
];

const EMAIL_CAPTURE_AFTER_QUESTION = 5; // Show email capture after question index 5 (6th question)

const categoryInfo = {
  communication: { label: "Communication", icon: MessageCircle, color: "text-accent" },
  intimacy: { label: "Closeness & Intimacy", icon: Heart, color: "text-gold" },
  trust: { label: "Trust & Security", icon: Shield, color: "text-forest-light" },
};

const API_BASE = "";

const STORAGE_KEY = "assessment_state";

const getCategoryTip = (category: "communication" | "intimacy" | "trust", score: number): string => {
  if (category === "communication") {
    if (score < 35) return "Try introducing a rule: 10 minutes a day of just listening, without responding.";
    if (score < 55) return "Before reacting in conflicts, try summarizing your partner's position in your own words first.";
    if (score < 75) return "Start a weekly check-in where you openly talk about how your week went.";
    return "Keep it up — make sure to actively maintain this foundation.";
  }
  if (category === "intimacy") {
    if (score < 35) return "Start with one small daily gesture — a genuine 'How are you?' can be a powerful beginning.";
    if (score < 55) return "Plan one intentional evening together per week — no phones.";
    if (score < 75) return "Try something new together — shared experiences strengthen the bond.";
    return "Your closeness is palpable. Make sure to protect it even during stressful times.";
  }
  // trust
  if (score < 35) return "Rebuilding trust starts with small, reliable promises — keep them consistently.";
  if (score < 55) return "Talk openly about your insecurities — showing vulnerability strengthens the connection.";
  if (score < 75) return "Make a conscious effort to give each other the benefit of the doubt.";
  return "Keep it up — make sure to actively maintain this foundation.";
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
    if (score < 65) return { label: "Critical", description: "This needs urgent attention." };
    if (score < 75) return { label: "Strained", description: "There are significant challenges." };
    if (score < 85) return { label: "Shaky", description: "There are visible cracks — act now." };
    return { label: "Stable", description: "Solid foundation — but don't stop here." };
  };

  const getZoneMessage = (score: number) => {
    if (score < 65) {
      return {
        headline: "Your relationship is at a tipping point.",
        body: "Without change, things will get worse in the coming weeks. But you're here — that shows you're ready. Every day counts now.",
        cta: "Let's talk this week",
        ctaSub: "Secure an immediate appointment — I'll get back to you within 24 hours.",
        urgency: "critical" as const,
      };
    }
    if (score < 75) {
      return {
        headline: "There are serious cracks — but the foundation is still there.",
        body: "These problems won't resolve themselves without deliberate action. You need a clear next step right now.",
        cta: "Book a Free Consultation",
        ctaSub: "15 minutes that could make all the difference.",
        urgency: "high" as const,
      };
    }
    if (score < 85) {
      return {
        headline: "Your relationship has potential — let's work on it.",
        body: "You caught it early. That's your advantage. Most people wait until it's too late. You didn't. That's already a sign of strength.",
        cta: "Book a Consultation",
        ctaSub: "Together we'll figure out how to unlock your full potential.",
        urgency: "moderate" as const,
      };
    }
    return {
      headline: "You're on a good path — let's solidify it.",
      body: "Your relationship shows real strength. Coaching can help you maintain this level and keep growing.",
      cta: "Book a Coaching Session",
      ctaSub: "For couples who want to get the most out of their relationship.",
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
          selectedLabel: selectedOption?.label || "No answer",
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
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <p className="font-body text-gold text-sm uppercase tracking-[0.25em] mb-2">
              Relationship Assessment
            </p>
            <h1 className="font-display text-2xl md:text-3xl text-primary-foreground">
              Find out where your relationship stands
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
              Almost there — just a few more questions.
            </h2>
            <p className="font-body text-muted-foreground text-base leading-relaxed max-w-md mx-auto">
              Enter your email address so we can send you your personalized
              results with specific recommendations.
            </p>
          </div>

          <div className="max-w-sm mx-auto space-y-4">
            <Input
              type="email"
              placeholder="your@email.com"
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
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="flex items-center justify-start mt-10">
            <Button variant="ghost" onClick={handleBack} className="font-body">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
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
              Your Results
            </p>
            <h1 className="font-display text-3xl md:text-4xl text-primary-foreground">
              Relationship Assessment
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
                Urgent
              </div>
            )}
            {zone.urgency === "high" && (
              <div className="inline-flex items-center gap-2 bg-gold/20 text-gold-light px-4 py-2 rounded-full text-sm font-body mb-4">
                <Clock className="w-4 h-4" />
                Act Now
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
              className="text-lg px-6 sm:px-12 py-7 max-w-full whitespace-normal group"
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
              href="https://wa.me/4367762037179?text=Hi%20Christoph%2C%20I%20just%20took%20the%20Relationship%20Assessment%20and%20I%27d%20love%20to%20talk%20about%20my%20results."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("cta_whatsapp")}
              className="font-body text-primary-foreground/50 hover:text-primary-foreground/70 text-sm mt-3 inline-block transition-colors underline underline-offset-2"
            >
              Or message me directly on WhatsApp
            </a>
          </div>

          {sendingResults && (
            <p className="text-center font-body text-muted-foreground text-sm mb-4">
              Sending results via email...
            </p>
          )}

          <div className="text-center">
            <button
              onClick={() => navigate("/")}
              className="font-body text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              &larr; Back to Home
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
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <p className="font-body text-gold text-sm uppercase tracking-[0.25em] mb-2">
            Relationship Assessment
          </p>
          <h1 className="font-display text-2xl md:text-3xl text-primary-foreground">
            Find out where your relationship stands
          </h1>
        </div>
      </div>

      {/* Progress */}
      <div className="container mx-auto px-6 py-6 max-w-2xl">
        <div className="flex items-center justify-between mb-2">
          <span className="font-body text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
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
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Button
            variant="hero"
            onClick={handleNext}
            disabled={!answers[question.id]}
            className="px-8"
          >
            {currentQuestion === questions.length - 1 ? "Show Results" : "Next"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
