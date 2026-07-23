"use client";

import { useCallback, useEffect, useState } from "react";
import {
  sendMessage,
  getMessagesByConversationId,
} from "@/lib/api/chat";
import { getConversations } from "@/lib/api/conversations"
import type { Conversation } from "@/dto/conversation.dto";
import ChatSidebar from "./ChatSidebar";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import { Message ,MessageRole} from "@/dto/chat.dto";

export default function ChatInterface() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [conversations, setConversations] =
    useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] =
    useState("");
  const [messagesByConversation, setMessagesByConversation] =
    useState<Record<string, Message[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId,
  );
  const messages = messagesByConversation[activeConversationId] ?? [];


  const loadMessages = useCallback(async (conversationId: string) => {
    try {
      const conversation = await getMessagesByConversationId(conversationId);
      setMessagesByConversation((prev) => ({  
        ...prev,
        [conversationId]: conversation.messages,
      }));

      setActiveConversationId(conversationId);
    } catch (error) {
      console.error("Failed to load messages", error);
    }
  }, []);

  const loadConversations = useCallback(async () => {
    try {
      const conversations = await getConversations();

      setConversations(conversations);

      if (conversations.length > 0) {
        await loadMessages(conversations[0].id);
      }
    } catch (error) {
      console.error("Failed to load conversations", error);
    }
  }, [loadMessages]);

  // Load initial conversations on mount. Deferred so setState is not
  // called synchronously inside the effect body (react-hooks/set-state-in-effect).
  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const data = await getConversations();
        if (cancelled) return;

        setConversations(data);

        if (data.length > 0) {
          const conversation = await getMessagesByConversationId(data[0].id);
          if (cancelled) return;

          setMessagesByConversation((prev) => ({
            ...prev,
            [data[0].id]: conversation.messages,
          }));
          setActiveConversationId(data[0].id);
        }
      } catch (error) {
        console.error("Failed to load conversations", error);
      }
    }

    void init();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectConversation = useCallback(
    async (id: string) => {
      setSidebarOpen(false);
      await loadMessages(id);
    },
    [loadMessages]
  );

  const handleNewChat = () => {
    setActiveConversationId("");
    setMessagesByConversation((prev) => ({ ...prev, "": [] }));
    setSidebarOpen(false);
  };

  const handleSendMessage = useCallback(
    async (content: string) => {
      const userMessage: Message = {
        id: `msg-${Date.now()}`,
        role: MessageRole.user,
        content,
        createdAt: new Date().toISOString()
      };

      setMessagesByConversation((prev) => ({
        ...prev,
        [activeConversationId]: [
          ...(prev[activeConversationId] ?? []),
          userMessage,
        ],
      }));

      setIsTyping(true);

      try {
        const response = await sendMessage({
          conversationId: activeConversationId.startsWith("conv-new")
            ? undefined
            : activeConversationId,
          message: content,
        });

        if (
          response.conversationId !== activeConversationId &&
          activeConversationId.startsWith("conv-new")
        ) {
          setMessagesByConversation((prev) => ({
            ...prev,
            [response.conversationId]: prev[activeConversationId] ?? [],
          }));

          setActiveConversationId(response.conversationId);
        }
        await loadMessages(response.conversationId);
        await loadConversations();
      } finally {
        setIsTyping(false);
      }
    },
    [activeConversationId, loadConversations, loadMessages],
  );

  const handleRegenerate = useCallback(
    async (messageId: string) => {
      setIsLoading(true);
      setIsTyping(true);

      // TODO: Replace with POST /api/chat { regenerate: true, messageId }
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setMessagesByConversation((prev) => {
        const msgs = prev[activeConversationId] ?? [];
        const idx = msgs.findIndex((m) => m.id === messageId);
        if (idx === -1) return prev;

        const updated = [...msgs];
        updated[idx] = {
          ...updated[idx],
          content:
            "Here's a regenerated response with a fresh perspective. Connect the API to get real AI-generated content based on your conversation context.",
          createdAt: new Date().toISOString(),
        };
        return { ...prev, [activeConversationId]: updated };
      });

      setIsTyping(false);
      setIsLoading(false);
    },
    [activeConversationId],
  );

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <ChatSidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        collapsed={sidebarCollapsed}
        mobileOpen={sidebarOpen}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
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
          title={activeConversation?.title ?? "New conversation"}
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
