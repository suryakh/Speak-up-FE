import { createMessage, getMessagesByConversationId } from "@/repositories/message.repository";
import { getConversationById } from "@/repositories/conversation.repository";
import { SendMessageRequest } from "@/dto/chat.dto";
import { generateResponse } from "./ai.service";
import { MessageRole } from "@prisma/client";
import { getGraph } from "@/repositories/graph.repository";

export async function sendMessage(
  userId: string,
  request: SendMessageRequest,
) {
  const conversationId = request.conversationId;
  const message = request.message;

  if (!conversationId) {
    throw new Error("conversationId is required");
  }

  const conversation = await getConversationById(conversationId, userId);

  const graphObject = await getGraph(conversationId)

  if (!conversation) {
    throw new Error("No conversationId found");
  }

  await createMessage(conversation.id, MessageRole.user, message);

  const allMessages = await getMessagesByConversationId(conversation.id);

  const aiMessages = allMessages.map(({ role, content }) => ({
    role: role.toLowerCase() as "user" | "assistant",
    content,
  }));
  

  const assistantResponse = await generateResponse(aiMessages,graphObject?.graph || {} ,message, graphObject?.course_id || '');
  await createMessage(
    conversation.id,
    MessageRole.assistant,
    assistantResponse.content,
  );

  return {
    conversationId: conversation.id,
    assistantMessage: assistantResponse.content,
  };
}
