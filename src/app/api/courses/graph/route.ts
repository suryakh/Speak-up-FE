import { UserRole } from "@prisma/client";
import { getCurrentUser } from "@/lib/user";
import { storeGraph } from "@/repositories/graph.repository";
import { generateGraphAi } from "@/services/ai.service";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (user.role !== UserRole.ADMIN) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();

    const data = {
      title: body.title,
      description: body.description,
      difficulty: body.difficulty,
    };

    const graph = await generateGraphAi(data);
    await storeGraph(body.id, graph);

    return Response.json(graph);
  } catch {
    return Response.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
