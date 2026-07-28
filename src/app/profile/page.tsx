import Button from "@/components/common/Button";
import Logo from "@/components/common/Logo";
import CourseManagement from "@/components/profile/CourseManagement";
import { requireUser } from "@/lib/auth";
import { isAdmin } from "@/lib/roles";
import { getCurrentUser } from "@/lib/user";
import { Mail, User } from "lucide-react";

export default async function ProfilePage() {
  const authUser = await requireUser("/profile");
  const dbUser = await getCurrentUser();
  const showAdminSection = Boolean(dbUser && isAdmin(dbUser.role));

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <div className="mb-10">
        <Logo size="sm" href="/" />
      </div>

      <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
        Profile
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Your account</h1>
      <p className="mt-2 text-muted">
        Details for the account you signed in with.
      </p>

      <div
        className={`mt-8 grid gap-8 ${
          showAdminSection ? "lg:grid-cols-[minmax(0,20rem)_1fr]" : "max-w-md"
        }`}
      >
        <section
          aria-label="Profile details"
          className="space-y-4 rounded-2xl border border-border bg-surface/50 p-6"
        >
          <h2 className="text-lg font-semibold tracking-tight">
            Profile details
          </h2>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
              <User size={18} aria-hidden />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Name
              </p>
              <p className="mt-1 text-base font-medium">
                {authUser.name ?? "Not provided"}
              </p>
            </div>
          </div>

          <div className="border-t border-border" />

          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
              <Mail size={18} aria-hidden />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Email
              </p>
              <p className="mt-1 text-base font-medium">
                {authUser.email ?? "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button variant="danger" size="sm" href="/auth/logout">
              Logout
            </Button>
          </div>
        </section>

        {showAdminSection && (
          <section
            aria-label="Admin"
            className="rounded-2xl border border-border bg-surface/50 p-6"
          >
            <CourseManagement />
          </section>
        )}
      </div>
    </main>
  );
}
