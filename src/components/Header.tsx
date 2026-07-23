import Link from "next/link";
import { auth0 } from "@/lib/auth0";

export default async function Header() {
  const session = await auth0.getSession();

  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-2xl font-bold">
          SpeakUp
        </Link>

        {session ? (
          <a
            href="/auth/logout"
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Logout
          </a>
        ) : (
          <a
            href="/auth/login"
            className="rounded bg-blue-600 px-4 py-2 text-white"
          >
            Login
          </a>
        )}
      </div>
    </header>
  );
}