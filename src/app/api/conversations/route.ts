import { getCurrentUser } from "@/lib/user";
import { getConversations } from "@/services/conversations.service";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return Response.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const conversations = await getConversations(user.id);

    return Response.json(conversations);
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}