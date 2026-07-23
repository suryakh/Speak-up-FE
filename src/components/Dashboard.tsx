import { SessionData } from "@auth0/nextjs-auth0/types";

type DashboardProps = {
  session: SessionData;
};

export default function Dashboard({ session }: DashboardProps) {
  return (
    <section className="mx-auto max-w-6xl p-10">
      <h1 className="mb-2 text-4xl font-bold">
        Welcome {session.user.name} 👋
      </h1>

      <p className="mb-8 text-gray-600">
        {session.user.email}
      </p>

      <div className="rounded-lg border p-6">
        <h2 className="mb-4 text-xl font-semibold">
          Recent Conversations
        </h2>

        <ul className="space-y-3">
          <li>🚀 JavaScript Closures</li>
          <li>⚡ Event Loop</li>
          <li>📘 TypeScript Generics</li>
        </ul>

        <button className="mt-8 rounded bg-blue-600 px-6 py-3 text-white">
          New Chat
        </button>
      </div>
    </section>
  );
}