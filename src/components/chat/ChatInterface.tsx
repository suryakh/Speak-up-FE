"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { sendMessage } from "@/lib/api/chat";
import { getConversations } from "@/lib/api/conversations";
import type { Conversation } from "@/dto/conversation.dto";
import ChatSidebar from "./ChatSidebar";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import { Message, MessageRole } from "@/dto/chat.dto";

type ChatInterfaceProps = {
  conversationId: string;
  initialTitle: string;
  initialMessages: Message[];
};

export default function ChatInterface({
  conversationId,
  initialTitle,
  initialMessages,
}: ChatInterfaceProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: conversationId,
      title: initialTitle,
      updatedAt: new Date().toISOString(),
    },
  ]);
  const [activeConversationId] = useState(conversationId);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadSidebar() {
      try {
        const data = await getConversations();
        if (!cancelled) {
          setConversations(data);
        }
      } catch (error) {
        console.error("Failed to load conversations", error);
      }
    }

    void loadSidebar();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectConversation = useCallback(
    (id: string) => {
      setSidebarOpen(false);
      if (id !== activeConversationId) {
        router.push(`/chat/${id}`);
      }
    },
    [activeConversationId, router],
  );

  const handleSendMessage = useCallback(
    async (content: string) => {
      const userMessage: Message = {
        id: `msg-${Date.now()}`,
        role: MessageRole.user,
        content,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

      try {
        const response = await sendMessage({
          conversationId: activeConversationId,
          message: content,
        });

        const assistantMessage: Message = {
          id: `msg-${Date.now() + 1}`,
          role: MessageRole.assistant,
          content: response.assistantMessage,
          createdAt: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        console.error("Failed to send message", error);
      } finally {
        setIsTyping(false);
      }
    },
    [activeConversationId],
  );

  const handleRegenerate = useCallback(async (messageId: string) => {
    setIsLoading(true);
    setIsTyping(true);

    // TODO: Replace with POST /api/chat { regenerate: true, messageId }
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setMessages((prev) => {
      const idx = prev.findIndex((m) => m.id === messageId);
      if (idx === -1) return prev;

      const updated = [...prev];
      updated[idx] = {
        ...updated[idx],
        content:
          "Here's a regenerated response with a fresh perspective. Connect the API to get real AI-generated content based on your conversation context.",
        createdAt: new Date().toISOString(),
      };
      return updated;
    });

    setIsTyping(false);
    setIsLoading(false);
  }, []);

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <ChatSidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        collapsed={sidebarCollapsed}
        mobileOpen={sidebarOpen}
        onSelectConversation={handleSelectConversation}
        onNewChat={() => router.push("/")}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          title={initialTitle}
          onToggleSidebar={() => setSidebarOpen(true)}
          onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
          sidebarCollapsed={sidebarCollapsed}
        />

        <MessageList
          messages={messages}
          isTyping={isTyping}
          onRegenerate={handleRegenerate}
          isLoading={isLoading}
          onSuggestionClick={handleSendMessage}
        />

        <ChatInput onSend={handleSendMessage} disabled={isTyping} />
      </div>
    </div>
  );
}
