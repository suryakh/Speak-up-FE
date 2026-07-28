"use client";

import Logo from "@/components/common/Logo";
import type { Conversation } from "@/dto/conversation.dto";
import ConversationList from "./ConversationList";
import Link from "next/link";
import {
  ChevronLeft,
  PanelLeftClose,
  Plus,
  Settings,
  User,
} from "lucide-react";

type ChatSidebarProps = {
  conversations: Conversation[];
  activeConversationId: string;
  collapsed: boolean;
  mobileOpen: boolean;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
};

export default function ChatSidebar({
  conversations,
  activeConversationId,
  collapsed,
  mobileOpen,
  onSelectConversation,
  onNewChat,
  onToggleCollapse,
  onCloseMobile,
}: ChatSidebarProps) {
  const sidebarClasses = `
    fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-surface transition-all duration-300 ease-in-out
    md:relative md:translate-x-0
    ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
    ${collapsed ? "md:w-16" : "md:w-72 w-72"}
  `;

  return (
    <aside className={sidebarClasses} aria-label="Chat sidebar">
      <div className={`flex h-14 items-center border-b border-border px-3 ${collapsed ? "justify-center" : "justify-between"}`}>
        <Logo size="sm" href="/" iconOnly={collapsed} />

        <div className="flex items-center gap-1">
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-foreground md:hidden"
            aria-label="Close sidebar"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={onToggleCollapse}
            className="hidden rounded-lg p-2 text-muted hover:bg-white/5 hover:text-foreground md:inline-flex md:only-of-type"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {!collapsed && <PanelLeftClose size={18} />}
          </button>
        </div>
      </div>

      <div className="p-3">
        {/* <button
          onClick={onNewChat}
          className={`flex w-full items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3 py-2.5 text-sm font-medium transition-colors hover:border-violet-500/30 hover:bg-violet-500/10 ${
            collapsed ? "justify-center px-2" : ""
          }`}
          aria-label="New chat"
        >
          <Plus size={18} aria-hidden />
          {!collapsed && "New Chat"}
        </button> */}
        <Link
            href="/profile"
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground ${
              collapsed ? "justify-center px-2" : "flex-1"
            }`}
            aria-label="Profile"
          >
            <User size={18} aria-hidden />
            {!collapsed && "Profile"}
          </Link>
      </div>

      {!collapsed && (
        <div className="flex-1 overflow-hidden">
          {/* <p className="px-4 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Recent
          </p> */}
          {/* <ConversationList
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelect={onSelectConversation}
          /> */}
        </div>
      )}

      {/* <div className="mt-auto border-t border-border p-3">
        <div className={`flex ${collapsed ? "flex-col gap-1" : "gap-1"}`}>
          <button
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground ${
              collapsed ? "justify-center px-2" : "flex-1"
            }`}
            aria-label="Settings"
          >
            <Settings size={18} aria-hidden />
            {!collapsed && "Settings"}
          </button>
          <Link
            href="/profile"
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground ${
              collapsed ? "justify-center px-2" : "flex-1"
            }`}
            aria-label="Profile"
          >
            <User size={18} aria-hidden />
            {!collapsed && "Profile"}
          </Link>
        </div>
      </div> */}
    </aside>
  );
}
