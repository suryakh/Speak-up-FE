import { Auth0Client } from "@auth0/nextjs-auth0/server";
import { decodeJwt } from "jose";

export const auth0= new Auth0Client({
    async beforeSessionSaved(session, idToken) {
    if (idToken) {
      const claims = decodeJwt(idToken);

      (session.user as typeof session.user & { roles: string[] }).roles =
        (claims["https://speakup.ai/roles"] as string[]) ?? [];
    }

    return session;
  },
});