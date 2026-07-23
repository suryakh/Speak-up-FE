export default function LandingHero() {
  return (
    <section className="flex flex-col items-center justify-center py-32 text-center">
      <h1 className="mb-6 text-6xl font-bold">
        Learn Faster with AI
      </h1>

      <p className="mb-10 max-w-2xl text-lg text-gray-600">
        Ask questions, explore concepts, execute JavaScript and TypeScript,
        and learn interactively with SpeakUp.
      </p>

      <a
        href="/auth/login"
        className="rounded bg-blue-600 px-8 py-3 text-lg text-white"
      >
        Get Started
      </a>
    </section>
  );
}