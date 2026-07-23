"use client";

import type { Conversation } from "@/lib/mock/conversations";
import { MessageSquare } from "lucide-react";

type ConversationListProps = {
  conversations: Conversation[];
  activeConversationId: string;
  onSelect: (id: string) => void;
};

function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function ConversationList({
  conversations,
  activeConversationId,
  onSelect,
}: ConversationListProps) {
  return (
    <ul
      className="custom-scrollbar space-y-0.5 overflow-y-auto px-2 pb-4"
      role="listbox"
      aria-label="Conversations"
    >
      {conversations.map((conversation) => {
        const isActive = conversation.id === activeConversationId;

        return (
          <li key={conversation.id} role="option" aria-selected={isActive}>
            <button
              onClick={() => onSelect(conversation.id)}
              className={`group flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                isActive
                  ? "bg-violet-500/15 text-foreground"
                  : "text-muted hover:bg-white/5 hover:text-foreground"
              }`}
            >
              <MessageSquare
                size={16}
                className={`mt-0.5 shrink-0 ${
                  isActive ? "text-violet-400" : "text-muted-foreground"
                }`}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <span className="block truncate font-medium">
                  {conversation.title}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {formatRelativeTime(conversation.updatedAt)}
                </span>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
