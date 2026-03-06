const keys = [
  {
    title: "Personal Responsibility",
    oneliner: "You can only change yourself.",
    description:
      "Stop trying to change your partner. The only person you can control is you. And that's exactly where the change begins.",
  },
  {
    title: "Space from Strength",
    oneliner: "Closeness comes from freedom — not from clinging.",
    description:
      "Give space — not out of withdrawal, but from inner security. Those who can let go draw the other person closer.",
  },
  {
    title: "Break the Patterns",
    oneliner: "Every couple has invisible patterns. Most don't know theirs.",
    description:
      "You're not really fighting about the dishes. There are deeper dynamics underneath. Once you see them, you can change them.",
  },
  {
    title: "Vulnerability as Strength",
    oneliner: "Walls protect — but they also isolate.",
    description:
      "Real connection happens when you show yourself. Not perfect, but real. That takes courage — and that courage makes all the difference.",
  },
  {
    title: "Clarity over Harmony",
    oneliner: "False peace destroys more than honest conflict.",
    description:
      "Say what you mean. Not hurtful, but clear. Relationships don't break from honesty — they break from what's left unsaid.",
  },
  {
    title: "Conscious Choice",
    oneliner: "A relationship doesn't just happen. You choose it — every day.",
    description:
      "Don't stay out of fear, don't stay out of habit. Stay because you consciously choose to. That changes everything.",
  },
  {
    title: "Take Action",
    oneliner: "Insight without action changes nothing.",
    description:
      "Small steps, consistently taken, change everything. Not someday. Now.",
  },
];

const Methode = () => {
  return (
    <section id="methode" className="py-24 bg-primary">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-gold text-sm uppercase tracking-[0.2em] mb-4">
            My Method
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
            The 7 Keys to a Strong Relationship
          </h2>
          <p className="font-body text-primary-foreground/70 text-lg">
            My method is based on 7 principles I've seen confirmed in hundreds
            of coaching sessions.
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
                  "{key.oneliner}"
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
