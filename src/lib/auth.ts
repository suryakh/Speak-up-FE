import { redirect } from "next/navigation";
import { auth0 } from "./auth0";

/**
 * Returns the current session if available.
 */
export async function getSession() {
  return await auth0.getSession();
}

/**
 * Returns the authenticated user or redirects to login.
 */
export async function requireUser() {
  const session = await auth0.getSession();

  if (!session) {
    redirect("/auth/login");
  }

  return session.user;
}