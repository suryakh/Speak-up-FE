import {
  createConversationForUserCourse,
  findConversationByUserCourseId,
  getConversationById,
  getConversationsByUserId,
} from "@/repositories/conversation.repository";
import {
  enrollUserInCourse,
  findCourseById,
} from "@/repositories/user-course.repository";

export class CourseNotFoundError extends Error {
  constructor(message = "Course not found") {
    super(message);
    this.name = "CourseNotFoundError";
  }
}

export class ConversationNotFoundError extends Error {
  constructor(message = "Conversation not found") {
    super(message);
    this.name = "ConversationNotFoundError";
  }
}

export async function getConversations(userId: string) {
  const conversations = await getConversationsByUserId(userId);

  return conversations.map((conversation) => ({
    id: conversation.id,
    title:
      conversation.title ??
      conversation.userCourse.course.title ??
      "Conversation",
    updatedAt: conversation.updatedAt.toISOString(),
    userCourseId: conversation.userCourseId,
    courseId: conversation.userCourse.course.id,
  }));
}

export async function getConversationByConId(
  conversationId: string,
  userId: string,
) {
  const conversation = await getConversationById(conversationId, userId);

  if (!conversation) {
    return null;
  }

  return {
    id: conversation.id,
    title:
      conversation.title ??
      conversation.userCourse.course.title ??
      "Conversation",
    userCourseId: conversation.userCourseId,
    courseId: conversation.userCourse.courseId,
    userId,
    createdAt: conversation.createdAt.toISOString(),
    updatedAt: conversation.updatedAt.toISOString(),
    messages: conversation.messages.map((message) => ({
      id: message.id,
      role: message.role,
      content: message.content,
      createdAt: message.createdAt.toISOString(),
    })),
  };
}

/**
 * Enroll the user in the course (UserCourse), then get or create
 * the 1:1 Conversation for that enrollment.
 */
export async function openCourseConversation(
  userId: string,
  courseId: string,
) {
  const course = await findCourseById(courseId);

  if (!course) {
    throw new CourseNotFoundError();
  }

  const userCourse = await enrollUserInCourse(userId, courseId);

  const existingConversation = await findConversationByUserCourseId(
    userCourse.id,
  );

  if (existingConversation) {
    return {
      conversationId: existingConversation.id,
      userCourseId: userCourse.id,
      courseId: course.id,
    };
  }

  const conversation = await createConversationForUserCourse(
    userCourse.id,
    course.title,
  );

  return {
    conversationId: conversation.id,
    userCourseId: userCourse.id,
    courseId: course.id,
  };
}
