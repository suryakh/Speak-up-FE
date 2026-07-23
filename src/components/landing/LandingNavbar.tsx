import Link from "next/link";
import Logo from "@/components/common/Logo";
import Button from "@/components/common/Button";
import { auth0 } from "@/lib/auth0";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
];

export default async function LandingNavbar() {
  const session = await auth0.getSession();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className="glass mx-auto mt-4 flex h-14 max-w-6xl items-center justify-between rounded-2xl px-6"
        aria-label="Main navigation"
      >
        <Logo size="sm" />

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {session ? (
            <Button variant="ghost" size="sm" href="/auth/logout" className="hidden sm:inline-flex">
              Sign out
            </Button>
          ) : (
            <Button variant="ghost" size="sm" href="/auth/login" className="hidden sm:inline-flex">
              Sign in
            </Button>
          )}
          <Button variant="primary" size="sm" href="/chat">
            Start Chatting
          </Button>
        </div>
      </nav>
    </header>
  );
}
