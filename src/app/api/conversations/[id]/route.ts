import { getCurrentUser } from "@/lib/user";
import { getConversationByConId } from "@/services/conversations.service";

export async function GET(
    request: Request,
    context: { params: Promise<{ id: string }> }
) {
    try {

        const { id } = await context.params;
        const user = await getCurrentUser()

        if (!user) {
            return Response.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }
        const conversation = await getConversationByConId(id, user.id)
        return Response.json(conversation)
    }
    catch (error) {
        console.error(error);

        return Response.json(
            { message: "Internal Server Error" },
            { status: 500 }
        );
    }
}