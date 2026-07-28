import { prisma } from "@/lib/prisma";

export async function getConversationsByUserId(userId: string) {
  return prisma.conversation.findMany({
    where: {
      userCourse: {
        userId,
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
    select: {
      id: true,
      title: true,
      updatedAt: true,
      userCourseId: true,
      userCourse: {
        select: {
          course: {
            select: {
              id: true,
              title: true,
            },
          },
        },
      },
    },
  });
}

export async function getConversationById(
  conversationId: string,
  userId: string,
) {
  return prisma.conversation.findFirst({
    where: {
      id: conversationId,
      userCourse: {
        userId,
      },
    },
    include: {
      messages: {
        orderBy: {
          createdAt: "asc",
        },
      },
      userCourse: {
        select: {
          id: true,
          courseId: true,
          course: {
            select: {
              id: true,
              title: true,
            },
          },
        },
      },
    },
  });
}

export async function createConversationForUserCourse(
  userCourseId: string,
  title: string,
) {
  return prisma.conversation.create({
    data: {
      userCourseId,
      title: title.substring(0, 80),
    },
  });
}

export async function findConversationByUserCourseId(userCourseId: string) {
  return prisma.conversation.findUnique({
    where: {
      userCourseId,
    },
    select: {
      id: true,
    },
  });
}
