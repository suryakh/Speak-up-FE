import { Difficulty, GraphStatus, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function listCourses() {
  return prisma.course.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      description: true,
      difficulty: true,
      slug: true,
      graphStatus: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function listCourseCards() {
  return prisma.course.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      slug: true,
    },
  });
}

export async function findCourseBySlug(slug: string) {
  return prisma.course.findUnique({
    where: { slug },
    select: { id: true },
  });
}

export async function createCourse(data: {
  title: string;
  description: string;
  difficulty: Difficulty;
  slug: string;
}) {
  return prisma.course.create({
    data: {
      title: data.title,
      description: data.description,
      difficulty: data.difficulty,
      slug: data.slug,
      graphStatus: GraphStatus.PENDING,
    },
    select: {
      id: true,
      title: true,
      description: true,
      difficulty: true,
      slug: true,
      graphStatus: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function deleteCourseById(id: string) {
  try {
    return await prisma.course.delete({
      where: { id },
      select: {
        id: true,
        title: true,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return null;
    }
    throw error;
  }
}
