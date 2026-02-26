import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Datenschutz = () => {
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
            Datenschutzerklärung
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 max-w-2xl">
        <div className="prose prose-sm font-body text-muted-foreground space-y-6">
          <section>
            <h2 className="font-display text-xl text-foreground">
              1. Datenschutz auf einen Blick
            </h2>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber,
              was mit deinen personenbezogenen Daten passiert, wenn du diese
              Website besuchst. Personenbezogene Daten sind alle Daten, mit
              denen du persönlich identifiziert werden kannst.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              2. Verantwortliche Stelle
            </h2>
            {/* TODO: Fill in real details */}
            <p>
              Christoph Sacher
              <br />
              [Straße und Hausnummer]
              <br />
              [PLZ Ort]
              <br />
              Österreich
              <br />
              E-Mail: [deine@email.de]
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              3. Datenerfassung auf dieser Website
            </h2>

            <h3 className="font-display text-lg text-foreground mt-4">
              Beziehungsanalyse
            </h3>
            <p>
              Wenn du die Beziehungsanalyse auf dieser Website ausfüllst,
              werden deine Antworten lokal in deinem Browser verarbeitet und
              ein Ergebnis berechnet. Deine Antworten werden nicht auf einem
              Server gespeichert. Wenn du freiwillig deine E-Mail-Adresse
              angibst, wird diese zusammen mit deinem Ergebnis verwendet, um
              dir eine Zusammenfassung per E-Mail zu senden. Die E-Mail wird
              über den Dienst Resend (resend.com) verschickt.
            </p>

            <h3 className="font-display text-lg text-foreground mt-4">
              Kontaktaufnahme / Gesprächsanfrage
            </h3>
            <p>
              Wenn du über das Buchungsformular ein Erstgespräch anfragst,
              werden dein Name, deine E-Mail-Adresse, optional deine
              Telefonnummer sowie dein bevorzugter Terminwunsch an mich
              weitergeleitet. Diese Daten verwende ich ausschließlich, um dich
              zu kontaktieren und einen Termin zu vereinbaren.
            </p>

            <h3 className="font-display text-lg text-foreground mt-4">
              E-Mail-Versand
            </h3>
            <p>
              Für den Versand von E-Mails nutze ich den Dienst Resend
              (Resend, Inc., USA). Resend verarbeitet deine E-Mail-Adresse
              ausschließlich zum Zweck der E-Mail-Zustellung. Weitere
              Informationen findest du in der{" "}
              <a
                href="https://resend.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Datenschutzerklärung von Resend
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              4. Hosting
            </h2>
            <p>
              Diese Website wird bei Vercel Inc. (340 S Lemon Ave #4133,
              Walnut, CA 91789, USA) gehostet. Vercel kann beim Zugriff auf
              die Website technische Daten wie deine IP-Adresse, den
              Browsertyp und den Zeitpunkt des Zugriffs erfassen. Weitere
              Informationen findest du in der{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Datenschutzerklärung von Vercel
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              5. Deine Rechte
            </h2>
            <p>Du hast jederzeit das Recht auf:</p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Auskunft über deine gespeicherten Daten</li>
              <li>Berichtigung unrichtiger Daten</li>
              <li>Löschung deiner Daten</li>
              <li>Einschränkung der Verarbeitung</li>
              <li>Datenübertragbarkeit</li>
              <li>Widerspruch gegen die Verarbeitung</li>
            </ul>
            <p className="mt-2">
              Wende dich dazu einfach per E-Mail an mich. Du hast außerdem das
              Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu
              beschweren.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              6. Google Ads
            </h2>
            <p>
              Diese Website nutzt Google Ads, einen Dienst der Google Ireland
              Limited. Google kann Cookies setzen, um relevante Anzeigen zu
              schalten und die Wirksamkeit von Kampagnen zu messen. Weitere
              Informationen findest du in der{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Datenschutzerklärung von Google
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Datenschutz;
