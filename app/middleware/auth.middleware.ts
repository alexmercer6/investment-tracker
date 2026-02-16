import { getAuth } from "@clerk/react-router/server";
import type { DataFunctionArgs } from "node_modules/@clerk/react-router/dist/server/loadOptions";
import { eq } from "drizzle-orm";
import { redirect } from "react-router";
import { database } from "~/database/context";
import { users } from "~/database/schema/users";
import { userContext } from "~/server-context/user-context";

// Server-side Authentication Middleware
export async function authMiddleware(args: DataFunctionArgs) {
  const { userId: clerkUserId, sessionClaims, isAuthenticated } =
    await getAuth(args);
  if (!isAuthenticated || !clerkUserId) {
    throw redirect("/sign-in");
  }

  const db = database();
  let dbUser = await db.query.users.findFirst({
    where: eq(users.clerkId, clerkUserId),
  });

  if (!dbUser) {
    try {
      const [inserted] = await db
        .insert(users)
        .values({
          clerkId: clerkUserId,
          email: sessionClaims.email ?? "",
          firstName: sessionClaims.firstName ?? "",
          lastName: sessionClaims.lastName ?? "",
          fullName: sessionClaims.fullName ?? "",
        })
        .returning();
      if (inserted) dbUser = inserted;
    } catch {
      // Concurrent request may have inserted; re-fetch
      dbUser = await db.query.users.findFirst({
        where: eq(users.clerkId, clerkUserId),
      });
    }
    if (!dbUser) throw new Error("Failed to create or fetch user");
  }

  const { context } = args;
  context.set(userContext, {
    userId: dbUser.id,
    clerkUserId,
    email: sessionClaims.email ?? "",
    fullName: sessionClaims.fullName ?? "",
  });
}

export async function loggedInMiddleware(args: DataFunctionArgs) {
  const { isAuthenticated } = await getAuth(args);
  if (isAuthenticated) {
    redirect("/");
  }
}
