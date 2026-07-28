import type { CourseListItem, CreateCourseRequest } from "@/dto/course.dto";

export async function getCourses(): Promise<CourseListItem[]> {
  const response = await fetch("/api/courses");

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message ?? "Failed to load courses");
  }

  return response.json();
}

export async function createCourse(
  data: CreateCourseRequest,
): Promise<CourseListItem> {
  const response = await fetch("/api/courses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message ?? "Failed to create course");
  }

  return response.json();
}

export async function deleteCourse(id: string): Promise<void> {
  const response = await fetch(`/api/courses/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message ?? "Failed to delete course");
  }
}


export async function generateGraph(data: {
  id: string;
  title: string;
  description: string;
  difficulty: string;
}): Promise<unknown> {
  const response = await fetch(`/api/courses/graph`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message ?? "Failed to create course");
  }
  return response.json();
}