import type { Difficulty, GraphStatus } from "@prisma/client";

export interface CreateCourseRequest {
  title: string;
  description: string;
  difficulty: Difficulty;
}

export interface CourseListItem {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  slug: string;
  graphStatus: GraphStatus;
  createdAt: string;
  updatedAt: string;
}

export const DIFFICULTY_OPTIONS: { value: Difficulty; label: string }[] = [
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
];

export interface GraphRequest {
  title: string
  description: string
  difficulty: Difficulty
}
