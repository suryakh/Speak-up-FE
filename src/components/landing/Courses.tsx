import Link from "next/link";
import { getCourseCards } from "@/services/course.service";

function courseInitial(title: string): string {
  const trimmed = title.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
}

export default async function Courses() {
  const courses = await getCourseCards();

  if (courses.length === 0) {
    return null;
  }

  return (
    <section id="courses" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
            Courses
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Pick a course and start learning
          </h2>
          <p className="mt-4 text-muted">
            Choose a course to open a guided AI chat tailored to that topic.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}/start`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/50 p-4 transition-all duration-200 hover:border-violet-500/30 hover:bg-surface hover:shadow-lg hover:shadow-violet-500/5"
            >
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 text-lg font-semibold text-white"
                aria-hidden
              >
                {courseInitial(course.title)}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold text-foreground group-hover:text-violet-200">
                  {course.title}
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  Open chat
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
