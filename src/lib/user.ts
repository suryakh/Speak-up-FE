import { auth0 } from "./auth0";
import { prisma } from "./prisma";

export async function getCurrentUser() {
    const session = await auth0.getSession();

    if (!session) {
        return null;
    }

    const user = await prisma.user.upsert({
        where: {
            auth0Id: session.user.sub,
        },
        update: {},
        create: {
            auth0Id: session.user.sub,
            email: session.user.email!,
            name: session.user.name!,
            picture: session.user.picture,
        },
    });
    return user
}