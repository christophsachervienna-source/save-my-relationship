import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-couple.jpg";
import { trackEvent } from "@/lib/analytics";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Happy couple in the park"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="max-w-2xl">
          <p className="font-body text-gold text-sm uppercase tracking-[0.25em] mb-6 animate-fade-in">
            Christoph Sacher · Couples Therapy & Relationship Coaching
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6 animate-fade-up">
            Your relationship deserves{" "}
            <span className="text-gradient-gold italic">a real chance.</span>
          </h1>
          <p className="font-body text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Couples counseling & coaching for relationships in crisis. Find out in 3 minutes
            where your relationship stands — and get concrete next steps right away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button variant="hero" size="lg" className="text-base px-10 py-6" asChild onClick={() => trackEvent("cta_hero_assessment")}>
              <Link to="/assessment">Start Your Free Relationship Assessment</Link>
            </Button>
            <Button variant="heroOutline" size="lg" className="text-base px-10 py-6" asChild>
              <a href="#pain-points">Learn More</a>
            </Button>
          </div>
          <p className="font-body text-primary-foreground/50 text-sm mt-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            ✓ Free · ✓ Anonymous · ✓ Instant Results
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
