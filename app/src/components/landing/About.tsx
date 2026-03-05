import { CheckCircle2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import coachPhoto from "@/assets/christoph-sacher.jpg";

const credentials = [
  "Zertifizierter Beziehungscoach & Paartherapeut",
  "Über 500+ begleitete Paare & Einzelpersonen",
  "Einfühlsam, direkt und lösungsorientiert",
  "Für Männer und Frauen gleichermaßen",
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
                alt="Christoph Sacher — Beziehungscoach"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-accent/10 -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
              Über mich
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              Ich glaube an die Kraft <br />
              <span className="italic text-accent">deiner Beziehung</span>
            </h2>
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-6">
              Mein Name ist Christoph Sacher. Als Paartherapeut und Beziehungscoach
              helfe ich Menschen dabei, ihre Beziehungen ehrlich zu betrachten, Muster
              zu erkennen und neue Wege zu finden – ob gemeinsam als Paar oder für sich selbst.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Egal ob Mann oder Frau – in meinem Coaching begegnest du einem Raum
              ohne Bewertung, mit echtem Verständnis und konkreten Werkzeugen für
              den Alltag.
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
                Kostenloses Erstgespräch buchen
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
