"use client";

import { useState } from "react";
import MarkdownRenderer from "./MarkdownRenderer";
import { Bot, Check, Copy, RefreshCw, User } from "lucide-react";
import { Message, MessageRole } from "@/dto/chat.dto";

type MessageBubbleProps = {
  message: Message;
  onRegenerate?: () => void;
};

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function MessageBubble({
  message,
  onRegenerate,
}: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === MessageRole.user;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`group flex gap-3 py-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
          isUser
            ? "bg-violet-600/20 text-violet-400"
            : "bg-zinc-800 text-zinc-400"
        }`}
        aria-hidden
      >
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>

      <div
        className={`flex max-w-[85%] flex-col gap-1.5 ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "rounded-br-md bg-violet-600/20 text-violet-50"
              : "rounded-bl-md bg-surface-elevated"
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap text-sm leading-relaxed">
              {message.content}
            </p>
          ) : (
            <MarkdownRenderer content={message.content} />
          )}
        </div>

        <div
          className={`flex items-center gap-2 px-1 ${
            isUser ? "flex-row-reverse" : ""
          }`}
        >
          <time
            dateTime={message.createdAt}
            className="text-xs text-muted-foreground"
          >
            {formatTime(message.createdAt)}
          </time>

          <div className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              onClick={handleCopy}
              className="rounded-md p-1 text-muted-foreground hover:bg-white/5 hover:text-foreground"
              aria-label={copied ? "Copied" : "Copy message"}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>

            {!isUser && onRegenerate && (
              <button
                onClick={onRegenerate}
                className="rounded-md p-1 text-muted-foreground hover:bg-white/5 hover:text-foreground"
                aria-label="Regenerate response"
              >
                <RefreshCw size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
