import { Message } from "./chat.dto";

export interface Conversation {
  id: string;
  title: string;
  messages?: Message[];
  createdAt?: string;
  updatedAt: string;
  userId?: string;
  userCourseId?: string;
  courseId?: string;
}
