import { Message, MessageRole } from "./chat.dto";

export interface Conversation {
  id: string;
  title: string;
  messages: Message[]
  cretedAt: string;
  updatedAt: string;
  userId: string
};