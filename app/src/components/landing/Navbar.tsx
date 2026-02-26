import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="font-display text-xl text-primary-foreground tracking-wide">
          Christoph Sacher, MSc.
        </Link>
        <div className="flex items-center gap-6">
          <Link
            to="/ratgeber"
            className="font-body text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors hidden sm:block"
          >
            Ratgeber
          </Link>
          <Button variant="hero" size="sm" className="px-6" asChild>
            <Link to="/beziehungsanalyse">Beziehungsanalyse starten</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
