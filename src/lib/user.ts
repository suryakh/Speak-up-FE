import { auth0 } from "./auth0";
import { prisma } from "./prisma";
import { resolveRoleFromAuth0User } from "./roles";

export async function getCurrentUser() {
  const session = await auth0.getSession();
  if (!session) {
    return null;
  }

  const role = resolveRoleFromAuth0User(
    session.user as Record<string, unknown>,
  );

  const user = await prisma.user.upsert({
    where: {
      auth0Id: session.user.sub,
    },
    update: {
      role,
      email: session.user.email!,
      name: session.user.name!,
      picture: session.user.picture,
    },
    create: {
      auth0Id: session.user.sub,
      email: session.user.email!,
      name: session.user.name!,
      picture: session.user.picture,
      role,
    },
  });
  return user;
}
