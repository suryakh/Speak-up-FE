import { requireUser } from "@/lib/auth";
import { getCurrentUser } from "@/lib/user";
import {
  CourseNotFoundError,
  openCourseConversation,
} from "@/services/conversations.service";
import { redirect } from "next/navigation";

type StartCoursePageProps = {
  params: Promise<{ courseId: string }>;
};

export default async function StartCoursePage({
  params,
}: StartCoursePageProps) {
  const { courseId } = await params;

  await requireUser(`/courses/${courseId}/start`);
  const user = await getCurrentUser();

  if (!user) {
    redirect(
      `/auth/login?returnTo=${encodeURIComponent(`/courses/${courseId}/start`)}`,
    );
  }

  let conversationId: string;

  try {
    const result = await openCourseConversation(user.id, courseId);
    conversationId = result.conversationId;
  } catch (error) {
    if (error instanceof CourseNotFoundError) {
      redirect("/");
    }
    throw error;
  }

  redirect(`/chat/${conversationId}`);
}
