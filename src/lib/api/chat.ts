import { Conversation } from "@/dto/conversation.dto";

export interface SendMessageRequest {
  conversationId?: string;
  message: string;
}

export interface SendMessageResponse {
  conversationId: string;
  assistantMessage: string
}

export interface conversationRequest {
  id:string;
}

export async function sendMessage(
  request: SendMessageRequest,
): Promise<SendMessageResponse> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to send message");
  }

  return response.json();
}

export async function getMessagesByConversationId(id:string):Promise<Conversation> {
  const response = await fetch(`/api/conversations/${id}`,{
    method:"GET",
    headers: {
      "Content-Type": "application/json",
    },
  })
  
  if(!response.ok){
    throw new Error("Failed to retrieve messages");
  }
  return response.json();

}
