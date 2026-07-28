import { CourseStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function enrollUserInCourse(userId: string, courseId: string) {
  return prisma.userCourse.upsert({
    where: {
      userId_courseId: {
        userId,
        courseId,
      },
    },
    create: {
      userId,
      courseId,
      status: CourseStatus.IN_PROGRESS,
      lastAccessedAt: new Date(),
    },
    update: {
      lastAccessedAt: new Date(),
    },
    include: {
      course: {
        select: {
          id: true,
          title: true,
        },
      },
    },
  });
}

export async function findCourseById(courseId: string) {
  return prisma.course.findUnique({
    where: { id: courseId },
    select: {
      id: true,
      title: true,
    },
  });
}
