"use client";

import { useEffect, useRef } from "react";
import { MessageRole, type Message } from "@/dto/chat.dto";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import { MessageSkeleton } from "@/components/common/Skeleton";

type MessageListProps = {
  messages: Message[];
  isTyping: boolean;
  isLoading: boolean;
  onRegenerate: (messageId: string) => void;
  onSuggestionClick?: (text: string) => void;
};

export default function MessageList({
  messages,
  isTyping,
  isLoading,
  onRegenerate,
  onSuggestionClick,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (messages.length === 0 && !isTyping) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h2 className="text-2xl font-semibold tracking-tight">
            What would you like to learn?
          </h2>
          <p className="mt-2 text-sm text-muted">
            Ask about any programming concept, debug an issue, or explore a new
            technology.
          </p>
          <div className="mt-8 grid gap-2 sm:grid-cols-2">
            {[
              "Explain React Server Components",
              "Debug my async/await code",
              "Compare REST vs GraphQL",
              "Teach me TypeScript generics",
            ].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => onSuggestionClick?.(suggestion)}
                className="rounded-xl border border-border bg-surface/50 px-4 py-3 text-left text-sm text-muted transition-colors hover:border-violet-500/30 hover:bg-violet-500/5 hover:text-foreground"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }
console.log(messages,"===mes")
  return (
    <div
      ref={containerRef}
      className="custom-scrollbar flex-1 overflow-y-auto"
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
    >
      {isLoading && messages.length === 0 ? (
        <MessageSkeleton />
      ) : (
        <div className="mx-auto max-w-3xl space-y-1 px-4 py-6">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              onRegenerate={
                message.role === MessageRole.assistant
                  ? () => onRegenerate(message.id)
                  : undefined
              }
            />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}
