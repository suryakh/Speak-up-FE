import { getCurrentUser } from "@/lib/user";
import { sendMessage } from "@/services/chat.service";

export async function POST(request: Request) {
  const body = await request.json();
  const user = await getCurrentUser();

  if (!user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const response = await sendMessage(user.id, {
      message: body.message,
      conversationId: body.conversationId,
      graph:body.graph,
      userMessage: body.userMessage,
      course_id:body.course_id
    });

    return Response.json(response);
  } catch (error) {
    console.error(error);
    const message =
      error instanceof Error ? error.message : "Internal Server Error";
    const status =
      message === "No conversationId found"
        ? 404
        : message.includes("required")
          ? 400
          : 500;

    return Response.json({ message }, { status });
  }
}
