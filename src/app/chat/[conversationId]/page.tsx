import ChatInterface from "@/components/chat/ChatInterface";
import { MessageRole } from "@/dto/chat.dto";
import { requireUser } from "@/lib/auth";
import { getCurrentUser } from "@/lib/user";
import {
  getConversationByConId,
} from "@/services/conversations.service";
import { redirect } from "next/navigation";

type ChatPageProps = {
  params: Promise<{ conversationId: string }>;
};

export default async function ChatPage({ params }: ChatPageProps) {
  const { conversationId } = await params;

  await requireUser(`/chat/${conversationId}`);
  const user = await getCurrentUser();

  if (!user) {
    redirect(
      `/auth/login?returnTo=${encodeURIComponent(`/chat/${conversationId}`)}`,
    );
  }

  const conversation = await getConversationByConId(conversationId, user.id);

  if (!conversation) {
    redirect("/");
  }

  return (
    <ChatInterface
      conversationId={conversation.id}
      initialTitle={conversation.title}
      initialMessages={conversation.messages.map((message) => ({
        id: message.id,
        role: message.role as MessageRole,
        content: message.content,
        createdAt: message.createdAt,
      }))}
    />
  );
}
