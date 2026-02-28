import { type ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Was passiert im kostenlosen Erstgespräch?",
    answer:
      "In 15 Minuten schauen wir uns gemeinsam an, wo du gerade stehst und was dich am meisten beschäftigt. Ich gebe dir eine ehrliche Einschätzung, ob und wie ich dir helfen kann — kein Verkaufsgespräch, keine Verpflichtung.",
  },
  {
    question: "Ist das Coaching online oder vor Ort?",
    answer:
      "Alle Sessions finden online per Videocall statt. Das gibt dir maximale Flexibilität — du kannst von überall teilnehmen, egal wo du bist.",
  },
  {
    question: "Was kostet das Coaching?",
    answer: (
      <>
        <span className="block mb-2"><strong className="text-foreground">Erstgespräch (15 Min.):</strong> Kostenlos — wir schauen gemeinsam, wo du stehst.</span>
        <span className="block mb-2"><strong className="text-foreground">Einzelsession (60 Min.):</strong> €150</span>
        <span className="block">Für nachhaltige Veränderung biete ich auch begleitende Programme über mehrere Monate an — welches Format am besten zu dir passt, besprechen wir im Erstgespräch.</span>
      </>
    ),
  },
  {
    question: "Wie schnell sehe ich Ergebnisse?",
    answer:
      "Viele Klienten berichten bereits nach der ersten Session von einem Aha-Moment und einem anderen Blick auf ihre Situation. Die echte Veränderung beginnt sofort — wenn du bereit bist, sie zuzulassen.",
  },
  {
    question: "Ist das auch für Einzelpersonen — oder nur für Paare?",
    answer:
      "Vor allem auch für Einzelpersonen. Du musst nicht warten, bis dein/e Partner/in bereit ist. Oft reicht es, wenn eine Person anfängt, etwas zu verändern — das verändert die gesamte Dynamik der Beziehung.",
  },
  {
    question: "Was ist der Unterschied zu einer Paartherapie?",
    answer:
      "Paartherapie schaut oft in die Vergangenheit und analysiert. Coaching schaut nach vorne und handelt. Ich gebe dir einen konkreten Plan, keine endlose Aufarbeitung. Beide Ansätze haben ihren Platz — aber wenn du jetzt Ergebnisse willst, ist Coaching der direktere Weg.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Häufige Fragen
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Noch Fragen? Hier sind Antworten.
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-card rounded-xl border border-border px-6 data-[state=open]:shadow-premium transition-shadow"
              >
                <AccordionTrigger className="font-display text-foreground text-left text-base py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-body text-muted-foreground text-sm leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
