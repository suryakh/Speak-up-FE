export type MessageRole = "user" | "assistant";

export type Message = {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
};

export const mockMessages: Record<string, Message[]> = {
  "conv-1": [
    {
      id: "msg-1",
      role: "user",
      content:
        "Can you explain JavaScript closures with a practical example? I keep seeing them in interviews.",
      timestamp: "2026-07-22T10:28:00Z",
    },
    {
      id: "msg-2",
      role: "assistant",
      content: `A **closure** is when a function remembers variables from its outer scope, even after that outer function has finished running.

Here's a classic example — a counter factory:

\`\`\`javascript
function createCounter(initial = 0) {
  let count = initial;

  return {
    increment() { return ++count; },
    decrement() { return --count; },
    getCount() { return count; },
  };
}

const counter = createCounter(10);
console.log(counter.increment()); // 11
console.log(counter.getCount());  // 11
\`\`\`

The inner functions \`increment\`, \`decrement\`, and \`getCount\` form closures over \`count\`. Even though \`createCounter\` has returned, \`count\` stays alive in memory.

> Closures are the foundation of data privacy in JavaScript — no need for \`private\` keywords.

Common use cases:
- Module patterns and encapsulation
- Event handlers that reference outer state
- Memoization and caching
- Callbacks in async code`,
      timestamp: "2026-07-22T10:28:30Z",
    },
    {
      id: "msg-3",
      role: "user",
      content: "What about closures in loops? I always get confused with var vs let.",
      timestamp: "2026-07-22T10:29:00Z",
    },
    {
      id: "msg-4",
      role: "assistant",
      content: `Great question — this is one of the most common closure pitfalls.

With \`var\`, all iterations share the **same** binding:

\`\`\`javascript
// Bug: prints 3, 3, 3
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
\`\`\`

With \`let\`, each iteration gets its **own** binding:

\`\`\`javascript
// Correct: prints 0, 1, 2
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
\`\`\`

| Keyword | Scope per iteration | Closure behavior |
|---------|--------------------|--------------------|
| \`var\`   | Function-scoped    | All callbacks share final value |
| \`let\`   | Block-scoped       | Each callback captures its own \`i\` |

If you must use \`var\`, wrap the body in an IIFE to create a new scope per iteration.`,
      timestamp: "2026-07-22T10:29:45Z",
    },
  ],
  "conv-2": [
    {
      id: "msg-5",
      role: "user",
      content:
        "What's the difference between React Server Components and Client Components?",
      timestamp: "2026-07-21T16:40:00Z",
    },
    {
      id: "msg-6",
      role: "assistant",
      content: `**Server Components** run only on the server. They can fetch data directly, access backend resources, and send zero JavaScript to the client for their own logic.

**Client Components** (marked with \`"use client"\`) run in the browser. They handle interactivity — state, effects, event handlers.

\`\`\`tsx
// Server Component (default in App Router)
async function UserProfile({ id }: { id: string }) {
  const user = await db.user.findUnique({ where: { id } });
  return <ProfileCard user={user} />;
}

// Client Component
"use client";
function LikeButton({ postId }: { postId: string }) {
  const [liked, setLiked] = useState(false);
  return <button onClick={() => setLiked(!liked)}>Like</button>;
}
\`\`\`

Rule of thumb: start with Server Components, add \`"use client"\` only where you need interactivity.`,
      timestamp: "2026-07-21T16:41:00Z",
    },
  ],
};

export const defaultConversationId = "conv-1";
