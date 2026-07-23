import { getConversationsByUserId, getConversationById } from "@/repositories/conversation.repository";

export async function getConversations(userId: string) {
  return getConversationsByUserId(userId);
}

export async function  getConversationByConId(conversationId:string, userId:string) {
  return getConversationById(conversationId,userId)
}
