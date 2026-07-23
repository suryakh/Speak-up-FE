import {
  Bot,
  Code2,
  History,
  Layers,
  Layout,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Conversations",
    description:
      "Natural, context-aware dialogue that adapts to your skill level and learning pace.",
  },
  {
    icon: Code2,
    title: "Code Playground",
    description:
      "Run JavaScript and TypeScript snippets inline. See results instantly as you learn.",
  },
  {
    icon: History,
    title: "Conversation History",
    description:
      "Pick up where you left off. Every conversation is saved and searchable.",
  },
  {
    icon: Zap,
    title: "Fast Responses",
    description:
      "Streaming responses with low latency. Get answers the moment you need them.",
  },
  {
    icon: Layout,
    title: "Modern Interface",
    description:
      "A clean, distraction-free workspace designed for deep focus and clarity.",
  },
  {
    icon: Layers,
    title: "Multi AI Provider",
    description:
      "Switch between AI models seamlessly. Choose the best engine for each task.",
    badge: "Coming soon",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Everything you need to learn effectively
          </h2>
          <p className="mt-4 text-muted">
            Built for developers who want to understand deeply, not just copy
            answers.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-border bg-surface/50 p-6 transition-all duration-300 hover:border-violet-500/30 hover:bg-surface hover:shadow-lg hover:shadow-violet-500/5"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 transition-colors group-hover:bg-violet-500/20">
                <feature.icon size={22} aria-hidden />
              </div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                {feature.badge && (
                  <span className="rounded-full bg-cyan-500/10 px-2 py-0.5 text-xs font-medium text-cyan-400">
                    {feature.badge}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
