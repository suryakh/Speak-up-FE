import Button from "@/components/common/Button";
import { auth0 } from "@/lib/auth0";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started and exploring AI-powered learning.",
    features: [
      "50 messages per day",
      "Conversation history",
      "Basic code playground",
      "Community support",
    ],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "For developers who learn daily and need unlimited access.",
    features: [
      "Unlimited messages",
      "Priority response speed",
      "Advanced code playground",
      "Export conversations",
      "Multi AI provider access",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "per user/month",
    description: "Collaborate and learn together with shared workspaces.",
    features: [
      "Everything in Pro",
      "Shared conversation library",
      "Team analytics",
      "Admin controls",
      "SSO integration",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

export default async function Pricing() {
  const session = await auth0.getSession();
  const startHref = session ? "/chat" : "/auth/login?returnTo=/chat";

  return (
    <section id="pricing" className="border-t border-border bg-surface/30 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-cyan-400">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-muted">
            Start free. Upgrade when you&apos;re ready. No hidden fees.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-violet-500/50 bg-gradient-to-b from-violet-500/10 to-surface shadow-xl shadow-violet-500/10"
                  : "border-border bg-surface/50"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-violet-600 px-3 py-0.5 text-xs font-medium text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-sm text-muted">/{plan.period}</span>
              </div>
              <p className="mt-3 text-sm text-muted">{plan.description}</p>

              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-violet-400"
                      aria-hidden
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  variant={plan.highlighted ? "primary" : "secondary"}
                  size="md"
                  href={startHref}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
