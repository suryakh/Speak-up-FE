import Button from "@/components/common/Button";
import { auth0 } from "@/lib/auth0";
import { ArrowRight, Sparkles } from "lucide-react";

export default async function Hero() {
  const session = await auth0.getSession();
  const startHref = session ? "/chat" : "/auth/login?returnTo=/chat";

  return (
    <section className="hero-glow relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        {session?.user && (
          <p
            className="animate-fade-in-up mb-6 text-lg text-violet-300 md:text-xl"
            style={{ animationDelay: "0ms" }}
          >
            Welcome back,{" "}
            <span className="font-semibold text-foreground">
              {session.user.name}
            </span>
          </p>
        )}

        <div
          className="animate-fade-in-up mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300"
          style={{ animationDelay: session?.user ? "50ms" : "0ms" }}
        >
          <Sparkles size={14} aria-hidden />
          AI-powered interactive learning
        </div>

        <h1
          className="animate-fade-in-up mx-auto max-w-4xl text-5xl font-bold tracking-tight md:text-7xl"
          style={{ animationDelay: "100ms" }}
        >
          Learn faster with{" "}
          <span className="gradient-text">intelligent conversations</span>
        </h1>

        <p
          className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg text-muted md:text-xl"
          style={{ animationDelay: "200ms" }}
        >
          Ask questions, explore concepts, run code in a live playground, and
          master programming through natural dialogue — powered by cutting-edge AI.
        </p>

        <div
          className="animate-fade-in-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: "300ms" }}
        >
          <Button variant="primary" size="lg" href={startHref}>
            Start Chatting
            <ArrowRight size={18} aria-hidden />
          </Button>
          <Button variant="secondary" size="lg" href="#how-it-works">
            Learn More
          </Button>
        </div>

        <div
          className="animate-fade-in-up mx-auto mt-20 max-w-3xl"
          style={{ animationDelay: "400ms" }}
        >
          <div className="gradient-border overflow-hidden rounded-2xl p-px">
            <div className="rounded-2xl bg-surface p-1">
              <div className="rounded-xl bg-zinc-950 p-6 text-left">
                <div className="mb-4 flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-xs text-muted-foreground">
                    SpeakUp Chat
                  </span>
                </div>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl rounded-br-md bg-violet-600/20 px-4 py-2.5 text-violet-100">
                      Explain async/await like I&apos;m new to JavaScript
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-zinc-800/80 px-4 py-2.5 text-zinc-300">
                      Think of <code className="text-violet-300">async/await</code> as
                      a cleaner way to write promises. Instead of chaining{" "}
                      <code className="text-violet-300">.then()</code>, you write
                      code that looks synchronous but runs asynchronously...
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
