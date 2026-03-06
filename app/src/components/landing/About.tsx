import { CheckCircle2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import coachPhoto from "@/assets/christoph-sacher.jpg";

const credentials = [
  "Certified Relationship Coach & Couples Therapist",
  "Over 500+ couples & individuals guided",
  "Empathetic, direct, and solution-oriented",
  "For men and women equally",
];

const About = () => {
  return (
    <section id="ueber-mich" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-premium">
              <img
                src={coachPhoto}
                alt="Christoph Sacher — Relationship Coach"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-accent/10 -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
              About Me
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              I believe in the power <br />
              <span className="italic text-accent">of your relationship</span>
            </h2>
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-6">
              My name is Christoph Sacher. As a couples therapist and relationship coach,
              I help people take an honest look at their relationships, recognize patterns,
              and find new paths forward — whether together as a couple or on their own.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Whether you're a man or a woman — in my coaching you'll find a space
              without judgment, with genuine understanding and practical tools for
              everyday life.
            </p>
            <ul className="space-y-4 mb-10">
              {credentials.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="font-body text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Button variant="hero" size="lg" className="text-base px-8 py-6 group" asChild>
              <Link to="/booking">
                <Calendar className="w-5 h-5 mr-2" />
                Book a Free Consultation
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
