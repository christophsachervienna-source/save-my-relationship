import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { WHATSAPP_URL } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

const Footer = () => {
  return (
    <footer className="py-16 bg-foreground">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-display text-xl text-background mb-2">
              Christoph Sacher, MSc.
            </p>
            <p className="font-body text-background/50 text-sm">
              Relationship Coaching with Heart & Mind
            </p>
          </div>

          <div className="flex items-center gap-8">
            <Link to="/guides" className="font-body text-background/60 hover:text-background text-sm transition-colors">
              Guides
            </Link>
            <Link to="/legal" className="font-body text-background/60 hover:text-background text-sm transition-colors">
              Legal
            </Link>
            <Link to="/privacy" className="font-body text-background/60 hover:text-background text-sm transition-colors">
              Privacy
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("cta_whatsapp")}
              className="font-body text-background/60 hover:text-background text-sm transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="border-t border-background/10 mt-10 pt-8 text-center">
          <p className="font-body text-background/40 text-sm flex items-center justify-center gap-1">
            © 2026 Christoph Sacher. Made with <Heart className="w-3 h-3 fill-accent text-accent" /> care.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
