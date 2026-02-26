import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Impressum = () => {
  const navigate = useNavigate();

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
          <h1 className="font-display text-3xl text-primary-foreground">
            Impressum
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 max-w-2xl">
        <div className="prose prose-sm font-body text-muted-foreground space-y-6">
          <section>
            <h2 className="font-display text-xl text-foreground">
              Angaben gemäß § 5 TMG
            </h2>
            {/* TODO: Fill in your real business details */}
            <p>
              Christoph Sacher
              <br />
              Beziehungscoaching
              <br />
              [Straße und Hausnummer]
              <br />
              [PLZ Ort]
              <br />
              Österreich
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">Kontakt</h2>
            <p>
              E-Mail: [deine@email.de]
              <br />
              Telefon: +43 677 620 37 179
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Umsatzsteuer-ID
            </h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27a
              Umsatzsteuergesetz:
              <br />
              [USt-IdNr. einfügen oder "Kleinunternehmerregelung gemäß § 19 UStG" angeben]
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <p>
              Christoph Sacher
              <br />
              [Adresse wie oben]
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Haftungsausschluss
            </h2>
            <p>
              Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt.
              Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
              kann jedoch keine Gewähr übernommen werden.
            </p>
            <p>
              Als Diensteanbieter bin ich gemäß § 7 Abs. 1 TMG für eigene
              Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Nach §§ 8 bis 10 TMG bin ich als
              Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
              gespeicherte fremde Informationen zu überwachen.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Urheberrecht
            </h2>
            <p>
              Die durch den Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem österreichischen Urheberrecht. Die
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der
              schriftlichen Zustimmung des Autors.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Impressum;
