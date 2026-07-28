import { prisma } from "@/lib/prisma";

export async function getConversationsByUserId(userId: string) {
  return prisma.conversation.findMany({
    where: {
      userId,
    },
    orderBy: {
      updatedAt: "desc",
    },
    select: {
      id: true,
      title: true,
      updatedAt: true,
    },
  });
}

export async function getConversationById(
  conversationId: string,
  userId: string
) {
  return prisma.conversation.findFirst({
    where: {
      id: conversationId,
      userId,
    },
    include: {
      messages: {
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });
}

export async function createConversation(userId: string,message:string) {
  return prisma.conversation.create({
    data: {
      userId,
      title: message.substring(0,30),
      courseId: "cms3bwh240000v88o4eqp7xd9"
    }
  });
}
