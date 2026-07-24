import ChatInterface from "@/components/chat/ChatInterface";
import { requireUser } from "@/lib/auth";

export default async function ChatPage() {
  await requireUser("/chat");

  return <ChatInterface />;
}
