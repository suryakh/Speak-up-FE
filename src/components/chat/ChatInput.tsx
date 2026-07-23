"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, Paperclip } from "lucide-react";
import Button from "@/components/common/Button";

type ChatInputProps = {
  onSend: (message: string) => void;
  disabled?: boolean;
};

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  }, []);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="shrink-0 border-t border-border bg-background px-4 py-4">
      <div className="mx-auto max-w-3xl">
        <div className="relative rounded-2xl border border-border bg-surface-elevated shadow-lg shadow-black/20 transition-colors focus-within:border-violet-500/40">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about programming..."
            disabled={disabled}
            rows={1}
            className="w-full resize-none bg-transparent px-4 py-3.5 pr-24 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
            aria-label="Message input"
          />

          <div className="absolute bottom-2 right-2 flex items-center gap-1">
            <button
              type="button"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              aria-label="Attach file"
              title="Attach file (coming soon)"
            >
              <Paperclip size={18} />
            </button>

            <Button
              variant="primary"
              size="sm"
              onClick={handleSubmit}
              disabled={!value.trim() || disabled}
              loading={disabled}
              className="!rounded-xl !px-3"
              aria-label="Send message"
            >
              <ArrowUp size={18} />
            </Button>
          </div>
        </div>

        <p className="mt-2 text-center text-xs text-muted-foreground">
          <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px]">
            Enter
          </kbd>{" "}
          to send,{" "}
          <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px]">
            Shift + Enter
          </kbd>{" "}
          for new line
        </p>
      </div>
    </div>
  );
}
