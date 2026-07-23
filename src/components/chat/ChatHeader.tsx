"use client";

import { Menu, PanelLeftOpen } from "lucide-react";

type ChatHeaderProps = {
  title: string;
  onToggleSidebar: () => void;
  onToggleCollapse: () => void;
  sidebarCollapsed: boolean;
};

export default function ChatHeader({
  title,
  onToggleSidebar,
  onToggleCollapse,
  sidebarCollapsed,
}: ChatHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-4">
      <button
        onClick={onToggleSidebar}
        className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-foreground md:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={20} />
      </button>

      {sidebarCollapsed && (
        <button
          onClick={onToggleCollapse}
          className="hidden rounded-lg p-2 text-muted hover:bg-white/5 hover:text-foreground md:inline-flex"
          aria-label="Expand sidebar"
        >
          <PanelLeftOpen size={20} />
        </button>
      )}

      <h1 className="truncate text-sm font-medium">{title}</h1>
    </header>
  );
}
