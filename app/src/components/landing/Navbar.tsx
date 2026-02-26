import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
        <div className="flex items-center gap-4">
          <Link
            to="/ratgeber"
            className="font-body text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors hidden sm:block"
          >
            Ratgeber
          </Link>
          <Button variant="hero" size="sm" className="px-6 hidden sm:inline-flex" asChild>
            <Link to="/beziehungsanalyse">Beziehungsanalyse starten</Link>
          </Button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden text-primary-foreground p-1"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sm:hidden bg-primary/95 backdrop-blur-md border-t border-primary-foreground/10 px-6 py-4 flex flex-col gap-4">
          <Link
            to="/ratgeber"
            onClick={() => setMenuOpen(false)}
            className="font-body text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors"
          >
            Ratgeber
          </Link>
          <Button variant="hero" size="sm" className="w-full" asChild>
            <Link to="/beziehungsanalyse" onClick={() => setMenuOpen(false)}>
              Beziehungsanalyse starten
            </Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
