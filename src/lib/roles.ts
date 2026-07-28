import { UserRole } from "@prisma/client";

/** Namespaced Auth0 custom claim for a single role string. */
const ROLE_CLAIM = "https://speakup.app/role";
/** Namespaced Auth0 custom claim for a roles array. */
const ROLES_CLAIM = "https://speakup.ai/roles";

/**
 * Reads the app role from Auth0 session user claims.
 * Falls back to STUDENT when no recognized role is present.
 */
export function resolveRoleFromAuth0User(
  auth0User: Record<string, unknown>,
): UserRole {
  const claim =
    auth0User[ROLE_CLAIM] ??
    auth0User.role ??
    firstRole(auth0User[ROLES_CLAIM]) ??
    firstRole(auth0User.roles);

  if (typeof claim === "string") {
    const normalized = claim.trim().toUpperCase();
    if (normalized === UserRole.ADMIN) {
      return UserRole.ADMIN;
    }
  }

  return UserRole.STUDENT;
}

function firstRole(value: unknown): unknown {
  if (Array.isArray(value) && value.length > 0) {
    return value[0];
  }
  return undefined;
}

export function isAdmin(role: UserRole): boolean {
  return role === UserRole.ADMIN;
}
