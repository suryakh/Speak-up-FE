"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import Button from "@/components/common/Button";
import CreateCourseModal from "@/components/profile/CreateCourseModal";
import type { CourseListItem } from "@/dto/course.dto";
import { DIFFICULTY_OPTIONS } from "@/dto/course.dto";
import { deleteCourse, generateGraph, getCourses } from "@/lib/api/courses";

function formatDifficulty(value: CourseListItem["difficulty"]): string {
  return (
    DIFFICULTY_OPTIONS.find((option) => option.value === value)?.label ?? value
  );
}

export default function CourseManagement() {
  const [courses, setCourses] = useState<CourseListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [genarateLoading,setGenerateLoading] = useState(false)

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load courses");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const data = await getCourses();
        if (!cancelled) {
          setCourses(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load courses",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void init();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Delete this course? This cannot be undone.",
    );
    if (!confirmed) return;

    setDeletingId(id);
    setError(null);

    try {
      await deleteCourse(id);
      setCourses((prev) => prev.filter((course) => course.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete course");
    } finally {
      setDeletingId(null);
    }
  };

  const handleGenerate = async (data: CourseListItem) => {
    setGenerateLoading(true);
    const requestedBody = {
      id: data.id,
      title: data.title,
      description: data.description,
      difficulty: data.difficulty,
    };
    const res = await generateGraph(requestedBody);
    setGenerateLoading(false);
    console.log(res, "==res");
  };

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Course Management
          </h2>
          <p className="mt-1 text-sm text-muted">
            Create and remove courses available to students.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setModalOpen(true)}
        >
          <Plus size={16} aria-hidden />
          Create Course
        </Button>
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead className="border-b border-border bg-surface-elevated/60">
            <tr>
              <th className="px-4 py-3 font-medium text-muted">Title</th>
              <th className="px-4 py-3 font-medium text-muted">Difficulty</th>
              <th className="px-4 py-3 font-medium text-muted">Delete</th>
              <th className="px-4 py-3 font-medium text-muted">Generate</th>

            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-muted">
                  Loading courses…
                </td>
              </tr>
            ) : courses.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-muted">
                  No courses yet. Create your first course.
                </td>
              </tr>
            ) : (
              courses.map((course) => (
                <tr
                  key={course.id}
                  className="border-b border-border last:border-b-0"
                >
                  <td className="px-4 py-3 font-medium">{course.title}</td>
                  <td className="px-4 py-3 text-muted">
                    {formatDifficulty(course.difficulty)}
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      variant="danger"
                      size="sm"
                      loading={deletingId === course.id}
                      onClick={() => handleDelete(course.id)}
                      disabled={deletingId !== null}
                    >
                      Delete
                    </Button>
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      variant="primary"
                      size="sm"
                      loading = {genarateLoading}
                      onClick={() => handleGenerate(course)}
                    >
                      Generate
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <CreateCourseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={loadCourses}
      />
    </section>
  );
}
