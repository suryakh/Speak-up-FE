export type Conversation = {
  id: string;
  title: string;
  updatedAt: string;
  preview: string;
};

export const mockConversations: Conversation[] = [
  {
    id: "conv-1",
    title: "JavaScript Closures Explained",
    updatedAt: "2026-07-22T10:30:00Z",
    preview: "Can you explain closures with a practical example?",
  },
  {
    id: "conv-2",
    title: "React Server Components",
    updatedAt: "2026-07-21T16:45:00Z",
    preview: "What's the difference between RSC and client components?",
  },
  {
    id: "conv-3",
    title: "TypeScript Generics Deep Dive",
    updatedAt: "2026-07-20T09:15:00Z",
    preview: "Help me understand generic constraints",
  },
  {
    id: "conv-4",
    title: "Event Loop in Node.js",
    updatedAt: "2026-07-19T14:20:00Z",
    preview: "How does the event loop handle async operations?",
  },
  {
    id: "conv-5",
    title: "CSS Grid Layout Patterns",
    updatedAt: "2026-07-18T11:00:00Z",
    preview: "Show me common grid patterns for dashboards",
  },
];
