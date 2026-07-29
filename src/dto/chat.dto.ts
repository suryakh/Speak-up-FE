export interface SendMessageRequest {
  message: string;
  conversationId: string;
  graph:string;
  userMessage:string
  course_id: string
}

export interface SendMessageResponse {
  conversationId: string;
  assistantMessage?: string;
}

export enum MessageRole {
  user = "user",
  assistant = "assistant",
}

export interface Message {
  id: string;
  conversationId?: string;
  role: MessageRole;
  content: string;
  createdAt: string;
}
