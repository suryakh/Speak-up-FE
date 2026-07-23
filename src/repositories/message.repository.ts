import { prisma } from "@/lib/prisma";
import { MessageRole } from "@prisma/client";


export async function createMessage(
  conversationId: string,
  role: MessageRole,
  content: string
) {
  return prisma.message.create({
    data: {
      conversationId,
      role,
      content
    }
  });
}

export async function getMessagesByConversationId(
  conversationId: string
) {
  return prisma.message.findMany({
    where: {
      conversationId,
    },
    orderBy: {
      createdAt: "asc",
    },
  });
}