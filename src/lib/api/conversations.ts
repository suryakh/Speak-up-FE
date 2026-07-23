import { Conversation } from "../mock/conversations";
import { Message } from "../mock/messages";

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

export async function getConversations():Promise<Conversation[]> {
  const response = await fetch(`/api/conversations`,{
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