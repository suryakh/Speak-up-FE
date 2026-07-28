const AI_SERVICE_URL = process.env.AI_SERVICE_URL!;

export async function generateResponse(
  messages: {
    role: "user" | "assistant";
    content: string;
  }[]
) {
  const response = await fetch(`${AI_SERVICE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate AI response");
  }

  return response.json();
}

export async function generateGraphAi(data: {
  title: string;
  description: string;
  difficulty: string;
}) {
  const response = await fetch(`${AI_SERVICE_URL}/generate-graph`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to generate AI response");
  }
  return response.json();
}

