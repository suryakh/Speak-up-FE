import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "SpeakUp replaced Stack Overflow for me. Instead of piecing together answers from five different threads, I get a coherent explanation tailored to what I already know.",
    author: "Sarah Chen",
    role: "Senior Frontend Engineer",
    company: "Vercel",
  },
  {
    quote:
      "The code playground is a game-changer. I can ask about a pattern, see it implemented, tweak it, and understand why it works — all in one flow.",
    author: "Marcus Johnson",
    role: "Full Stack Developer",
    company: "Stripe",
  },
  {
    quote:
      "I use SpeakUp daily to prep for system design interviews. The conversational format helps me articulate my thinking, not just memorize solutions.",
    author: "Priya Sharma",
    role: "Software Engineer",
    company: "Linear",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Loved by developers worldwide
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col rounded-2xl border border-border bg-surface/50 p-6"
            >
              <Quote
                size={20}
                className="mb-4 text-violet-400/60"
                aria-hidden
              />
              <p className="flex-1 text-sm leading-relaxed text-zinc-300">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 border-t border-border pt-4">
                <cite className="not-italic">
                  <span className="block text-sm font-semibold">
                    {item.author}
                  </span>
                  <span className="block text-xs text-muted">
                    {item.role} at {item.company}
                  </span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
