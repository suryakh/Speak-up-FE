import { createMessage,getMessagesByConversationId } from "@/repositories/message.repository";
import { createConversation, getConversationById } from "@/repositories/conversation.repository";
import { SendMessageRequest } from "@/dto/chat.dto";
import { generateResponse } from "./ai.service";
import { MessageRole } from "@prisma/client";

const roleMapper = {
    User: "user",

}

export async function sendMessage(
    userId: string,
    request: SendMessageRequest
) {
    let conversation;
    const conversationId = request.conversationId
    const message = request.message;
    if (!conversationId) {
        conversation = await createConversation(userId,request.message);
    } else {
        conversation = await getConversationById(
            conversationId,
            userId
        );
        if(!conversation){
            throw new Error("No conversationId found");
        }

    }

    await createMessage(
        conversation.id,
        MessageRole.USER,
        message
    );

    const allMessages = await getMessagesByConversationId(conversation.id)

    const aiMessages = allMessages.map(({ role, content }) => ({
        role: role.toLowerCase() as "user" | "assistant",
        content,
    }));

    const assistantResponse = await generateResponse(aiMessages)

    await createMessage(
        conversation.id,
        MessageRole.ASSISTANT,
        assistantResponse.content
    );

    return {
        conversationId: conversation.id,
        assistantMessage: assistantResponse.content
    };
}