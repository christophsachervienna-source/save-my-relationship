import { type ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "What happens in the free consultation?",
    answer:
      "In 15 minutes, we'll look at where you are right now and what's weighing on you most. I'll give you an honest assessment of whether and how I can help — no sales pitch, no obligation.",
  },
  {
    question: "Is coaching online or in person?",
    answer:
      "All sessions take place online via video call. This gives you maximum flexibility — you can join from anywhere, no matter where you are.",
  },
  {
    question: "How much does coaching cost?",
    answer: (
      <>
        <span className="block mb-2"><strong className="text-foreground">Free Consultation (15 min):</strong> Free — we'll look at where you stand together.</span>
        <span className="block mb-2"><strong className="text-foreground">Single Session (60 min):</strong> €150</span>
        <span className="block">For lasting change, I also offer guided programs over several months — we'll discuss which format suits you best during the free consultation.</span>
      </>
    ),
  },
  {
    question: "How quickly will I see results?",
    answer:
      "Many clients report an aha moment and a different perspective on their situation after just the first session. Real change starts immediately — if you're ready to let it in.",
  },
  {
    question: "Is this for individuals too — or only for couples?",
    answer:
      "Especially for individuals. You don't have to wait until your partner is ready. Often it's enough for one person to start making changes — that shifts the entire dynamic of the relationship.",
  },
  {
    question: "What's the difference between this and couples therapy?",
    answer:
      "Couples therapy often looks at the past and analyzes. Coaching looks forward and takes action. I give you a concrete plan, not endless processing. Both approaches have their place — but if you want results now, coaching is the more direct path.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.2em] mb-4">
            Frequently Asked Questions
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
            Got Questions? Here Are Answers.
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
