import { getCurrentUser } from "@/lib/user";
import { sendMessage } from "@/services/chat.service";


export async function POST(request: Request) {

    const body = await request.json();
    const user = await getCurrentUser();
    console.log(user,"===user")

    if (!user) {
        return Response.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }
    const requestData = {
        message: body.message,
        conversationId: body.conversationId
    }
    const response = await sendMessage(
        user.id,
        requestData,
    );

    return Response.json(response);


}