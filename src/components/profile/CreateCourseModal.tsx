"use client";

import { useState } from "react";
import type { Difficulty } from "@prisma/client";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import { DIFFICULTY_OPTIONS } from "@/dto/course.dto";
import { createCourse } from "@/lib/api/courses";

type CreateCourseModalProps = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface-elevated px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-violet-500/40 focus:outline-none focus:ring-2 focus:ring-violet-500/20";

export default function CreateCourseModal({
  open,
  onClose,
  onCreated,
}: CreateCourseModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("BEGINNER");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDifficulty("BEGINNER");
    setError(null);
  };

  const handleClose = () => {
    if (submitting) return;
    resetForm();
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      setError("Title is required");
      return;
    }

    if (!trimmedDescription) {
      setError("Description is required");
      return;
    }

    if (!difficulty) {
      setError("Difficulty is required");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await createCourse({
        title: trimmedTitle,
        description: trimmedDescription,
        difficulty,
      });
      resetForm();
      onCreated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create course");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} title="Create Course" onClose={handleClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="course-title" className="text-sm font-medium">
            Title
          </label>
          <input
            id="course-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={fieldClassName}
            placeholder="e.g. TypeScript Fundamentals"
            required
            disabled={submitting}
          />
        </div>

        <div>
          <label htmlFor="course-description" className="text-sm font-medium">
            Description
          </label>
          <textarea
            id="course-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className={`${fieldClassName} min-h-24 resize-y`}
            placeholder="What will students learn?"
            required
            disabled={submitting}
          />
        </div>

        <div>
          <label htmlFor="course-difficulty" className="text-sm font-medium">
            Difficulty
          </label>
          <select
            id="course-difficulty"
            value={difficulty}
            onChange={(event) =>
              setDifficulty(event.target.value as Difficulty)
            }
            className={fieldClassName}
            required
            disabled={submitting}
          >
            {DIFFICULTY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="text-sm text-red-400" role="alert">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" loading={submitting}>
            Create
          </Button>
        </div>
      </form>
    </Modal>
  );
}
