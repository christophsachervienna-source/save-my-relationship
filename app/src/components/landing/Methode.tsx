const keys = [
  {
    title: "Eigenverantwortung",
    oneliner: "Du kannst nur dich selbst verändern.",
    description:
      "Hör auf, deinen Partner ändern zu wollen. Der einzige Mensch, den du kontrollieren kannst, bist du. Und genau da beginnt die Veränderung.",
  },
  {
    title: "Raum aus Stärke",
    oneliner: "Nähe entsteht durch Freiheit — nicht durch Klammern.",
    description:
      "Gib Raum — nicht aus Rückzug, sondern aus innerer Sicherheit. Wer loslassen kann, zieht den anderen an.",
  },
  {
    title: "Muster durchbrechen",
    oneliner: "Jedes Paar hat unsichtbare Muster. Die meisten kennen ihre nicht.",
    description:
      "Ihr streitet nicht wirklich über den Abwasch. Dahinter stecken tiefere Dynamiken. Wer sie erkennt, kann sie verändern.",
  },
  {
    title: "Verletzlichkeit als Stärke",
    oneliner: "Mauern schützen — aber sie isolieren auch.",
    description:
      "Echte Verbindung entsteht, wenn du dich zeigst. Nicht perfekt, sondern echt. Das erfordert Mut — und genau der macht den Unterschied.",
  },
  {
    title: "Klarheit vor Harmonie",
    oneliner: "Falscher Frieden zerstört mehr als ehrlicher Konflikt.",
    description:
      "Sag, was du meinst. Nicht verletzend, aber klar. Beziehungen zerbrechen nicht an Ehrlichkeit — sondern an dem, was ungesagt bleibt.",
  },
  {
    title: "Bewusste Entscheidung",
    oneliner: "Eine Beziehung passiert nicht einfach. Du wählst sie — jeden Tag.",
    description:
      "Nicht aus Angst bleiben, nicht aus Gewohnheit. Sondern weil du dich bewusst dafür entscheidest. Das verändert alles.",
  },
  {
    title: "Ins Handeln kommen",
    oneliner: "Erkenntnis ohne Handlung verändert nichts.",
    description:
      "Kleine Schritte, konsequent umgesetzt, verändern alles. Nicht irgendwann. Jetzt.",
  },
];

const Methode = () => {
  return (
    <section id="methode" className="py-24 bg-primary">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-gold text-sm uppercase tracking-[0.2em] mb-4">
            Meine Methode
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
            Die 7 Schlüssel zu einer starken Beziehung
          </h2>
          <p className="font-body text-primary-foreground/70 text-lg">
            Meine Methode basiert auf 7 Prinzipien, die ich in hunderten
            Coachings bestätigt gesehen habe.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {keys.map((key, index) => (
            <div
              key={key.title}
              className="flex gap-6 items-start"
            >
              <span className="font-display text-3xl text-gold/40 font-bold shrink-0 w-10 text-right">
                {index + 1}
              </span>
              <div className="border-b border-primary-foreground/10 pb-6 flex-1">
                <h3 className="font-display text-xl text-primary-foreground mb-1">
                  {key.title}
                </h3>
                <p className="font-body text-gold text-sm font-medium mb-2">
                  „{key.oneliner}"
                </p>
                <p className="font-body text-primary-foreground/60 text-sm leading-relaxed">
                  {key.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methode;
