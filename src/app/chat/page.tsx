import ChatInterface from "@/components/chat/ChatInterface";
import { requireUser } from "@/lib/auth";
import { getCurrentUser } from "@/lib/user";

export default async function ChatPage() {
  await requireUser("/chat");
  // Ensure DB user + role are synced before chat APIs run.
  await getCurrentUser();

  return <ChatInterface />;
}
