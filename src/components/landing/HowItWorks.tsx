import { Brain, MessageCircle, Rocket } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: MessageCircle,
    title: "Ask anything",
    description:
      "Type your question in plain English. Whether it's a concept, bug, or architecture decision — just ask.",
  },
  {
    step: 2,
    icon: Brain,
    title: "AI thinks",
    description:
      "SpeakUp analyzes your question, considers context from your conversation, and crafts a tailored response.",
  },
  {
    step: 3,
    icon: Rocket,
    title: "Learn interactively",
    description:
      "Explore code examples, run snippets in the playground, and ask follow-ups until it clicks.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-surface/30 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-cyan-400">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Three steps to mastery
          </h2>
          <p className="mt-4 text-muted">
            From question to understanding in seconds, not hours of searching
            documentation.
          </p>
        </div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div
            className="pointer-events-none absolute top-16 hidden h-px w-full bg-gradient-to-r from-transparent via-violet-500/30 to-transparent md:block"
            aria-hidden
          />

          {steps.map((item) => (
            <article key={item.step} className="relative text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface-elevated shadow-lg shadow-violet-500/5">
                <item.icon size={28} className="text-violet-400" aria-hidden />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Step {item.step}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
