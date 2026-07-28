import { Difficulty, UserRole } from "@prisma/client";
import { getCurrentUser } from "@/lib/user";
import {
  CourseValidationError,
  createCourseFromRequest,
  getCourses,
} from "@/services/course.service";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (user.role !== UserRole.ADMIN) {
      return Response.json({ message: "Forbidden" }, { status: 403 });
    }

    const courses = await getCourses();
    return Response.json(courses);
  } catch (error) {
    console.error(error);
    return Response.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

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

    const course = await createCourseFromRequest({
      title: body.title,
      description: body.description,
      difficulty: body.difficulty as Difficulty,
    });

    return Response.json(course, { status: 201 });
  } catch (error) {
    if (error instanceof CourseValidationError) {
      return Response.json({ message: error.message }, { status: 400 });
    }

    console.error(error);
    return Response.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
