import { prisma } from "@/lib/prisma";

export async function storeGraph(courseId: string, data: unknown) {
  return prisma.course.update({
    where: { id: courseId },
    data: { aiContext: JSON.stringify(data) },
    select: {
      id: true,
      title: true,
    },
  });
}