import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const API_BASE = "";

const Booking = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isUrgent = searchParams.get("urgency") === "critical";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    preferredTime: isUrgent ? "asap" : "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.preferredTime) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/book-call`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, urgent: isUrgent }),
      });

      if (!res.ok) throw new Error("Failed to submit");
      trackEvent("booking_submitted");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or message me directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <div className="bg-primary py-8">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-display text-3xl md:text-4xl text-primary-foreground">
              Request Received
            </h1>
          </div>
        </div>

        <div className="container mx-auto px-6 py-16 max-w-lg text-center">
          <div className="w-20 h-20 rounded-full bg-forest-light/10 flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-forest-light" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
            Thank you, {form.name.split(" ")[0]}!
          </h2>
          <p className="font-body text-muted-foreground text-lg mb-6 leading-relaxed">
            {isUrgent
              ? "I'll get back to you as soon as possible — usually within 24 hours."
              : "I'll reach out to find a time that works for both of us."}
          </p>
          <p className="font-body text-muted-foreground text-base mb-10">
            Check your inbox ({form.email}) — you'll receive a confirmation.
          </p>
          <Button variant="hero" size="lg" onClick={() => navigate("/")} className="px-10">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-8">
        <div className="container mx-auto px-6">
          <button
            onClick={() => navigate(-1)}
            className="font-body text-primary-foreground/60 hover:text-primary-foreground text-sm mb-4 flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          {isUrgent && (
            <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-200 px-4 py-2 rounded-full text-sm font-body mb-4">
              <AlertTriangle className="w-4 h-4" />
              Urgent — we'll find an appointment as soon as possible
            </div>
          )}
          <p className="font-body text-gold text-sm uppercase tracking-[0.25em] mb-2">
            Free Consultation
          </p>
          <h1 className="font-display text-2xl md:text-3xl text-primary-foreground">
            {isUrgent
              ? "Let's talk this week"
              : "Book a Free Consultation"}
          </h1>
          <p className="font-body text-primary-foreground/60 mt-3">
            15 minutes — personal, confidential, no strings attached.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-body text-foreground">
              Name *
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="py-5"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="font-body text-foreground">
              Email *
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="py-5"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="font-body text-foreground">
              Phone{" "}
              <span className="text-muted-foreground font-normal">(optional, but recommended)</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 ..."
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className="py-5"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time" className="font-body text-foreground">
              When works best for you? *
            </Label>
            <Select
              value={form.preferredTime}
              onValueChange={(v) => setForm((f) => ({ ...f, preferredTime: v }))}
            >
              <SelectTrigger id="time" className="py-5">
                <SelectValue placeholder="Please select..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asap">As soon as possible</SelectItem>
                <SelectItem value="this-week">This week</SelectItem>
                <SelectItem value="next-week">Next week</SelectItem>
                <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                <SelectItem value="afternoon">Afternoon (12 - 5 PM)</SelectItem>
                <SelectItem value="evening">Evening (5 - 8 PM)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="font-body text-foreground">
              Brief message{" "}
              <span className="text-muted-foreground font-normal">(optional)</span>
            </Label>
            <textarea
              id="message"
              placeholder="What's weighing on you the most right now?"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              rows={3}
              className="flex w-full rounded-md border border-input bg-background px-3 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 font-body"
            />
          </div>

          {error && (
            <p className="font-body text-red-500 text-sm">{error}</p>
          )}

          <Button
            type="submit"
            variant="hero"
            size="lg"
            className="w-full text-lg py-7 group"
            disabled={submitting || !form.name.trim() || !form.email.trim() || !form.preferredTime}
          >
            {submitting ? "Sending..." : "Request Consultation"}
            {!submitting && (
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            )}
          </Button>

          <p className="font-body text-muted-foreground text-center text-sm">
            Your data is treated confidentially and never shared with third parties.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Booking;
