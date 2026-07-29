import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { JsonValue } from "@prisma/client/runtime/client";

export async function storeGraph(courseId: string, data: unknown) {
  return prisma.course.update({
    where: { id: courseId },
    data: { aiContext: data as Prisma.InputJsonValue},
    select: {
      id: true,
      title: true,
    },
  });
}

export async function getGraph(id: string): Promise<{graph:JsonValue,course_id:string} | undefined>{
  const conversation = await prisma.conversation.findUnique({
    where: {
      id: id,
    },
    include: {
      userCourse: {
        include: {
          course: true,
        },
      },
    },
  });
  if(conversation)
    return  { graph: conversation?.userCourse.course.aiContext, course_id: conversation.userCourse.course.id}
}