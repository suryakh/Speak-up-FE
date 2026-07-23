export interface SendMessageRequest {
  message: string;
  conversationId?: string;
}

export interface SendMessageResponse {
  conversationId: string;
}

export type MessageRole = "USER" | "ASSISTANT";