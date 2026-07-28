import { UserRole } from "@prisma/client";
import { getCurrentUser } from "@/lib/user";
import {
  CourseNotFoundError,
  CourseValidationError,
  removeCourse,
} from "@/services/course.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (user.role !== UserRole.ADMIN) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;
    const deleted = await removeCourse(id);

    return Response.json(deleted);
  } catch (error) {
    if (error instanceof CourseValidationError) {
      return Response.json({ message: error.message }, { status: 400 });
    }

    if (error instanceof CourseNotFoundError) {
      return Response.json({ message: error.message }, { status: 404 });
    }

    console.error(error);
    return Response.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
