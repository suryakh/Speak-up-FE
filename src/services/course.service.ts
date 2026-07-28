import { Difficulty } from "@prisma/client";
import type { CreateCourseRequest } from "@/dto/course.dto";
import { slugify } from "@/lib/slugify";
import {
  createCourse,
  deleteCourseById,
  findCourseBySlug,
  listCourseCards,
  listCourses,
} from "@/repositories/course.repository";

const VALID_DIFFICULTIES = new Set<string>(Object.values(Difficulty));

export class CourseValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CourseValidationError";
  }
}

export class CourseNotFoundError extends Error {
  constructor(message = "Course not found") {
    super(message);
    this.name = "CourseNotFoundError";
  }
}

export async function getCourses() {
  const courses = await listCourses();

  return courses.map((course) => ({
    ...course,
    createdAt: course.createdAt.toISOString(),
    updatedAt: course.updatedAt.toISOString(),
  }));
}

export async function getCourseCards() {
  return listCourseCards();
}

export async function createCourseFromRequest(request: CreateCourseRequest) {
  const title = request.title?.trim() ?? "";
  const description = request.description?.trim() ?? "";
  const difficulty = request.difficulty;

  if (!title) {
    throw new CourseValidationError("Title is required");
  }

  if (!description) {
    throw new CourseValidationError("Description is required");
  }

  if (!difficulty || !VALID_DIFFICULTIES.has(difficulty)) {
    throw new CourseValidationError("Difficulty is required");
  }

  const slug = await ensureUniqueSlug(slugify(title));

  const course = await createCourse({
    title,
    description,
    difficulty,
    slug,
  });

  return {
    ...course,
    createdAt: course.createdAt.toISOString(),
    updatedAt: course.updatedAt.toISOString(),
  };
}

export async function removeCourse(id: string) {
  if (!id?.trim()) {
    throw new CourseValidationError("Course id is required");
  }

  const deleted = await deleteCourseById(id);

  if (!deleted) {
    throw new CourseNotFoundError();
  }

  return deleted;
}

async function ensureUniqueSlug(baseSlug: string): Promise<string> {
  let slug = baseSlug;
  let suffix = 2;

  while (await findCourseBySlug(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
}
