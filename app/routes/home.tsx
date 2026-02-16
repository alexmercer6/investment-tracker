import type { MiddlewareFunction } from "react-router";
import type { Route } from "./+types/home";
import { authMiddleware } from "~/middleware/auth.middleware";
import { getUser, userContext } from "~/server-context/user-context";

export const middleware: MiddlewareFunction[] = [authMiddleware];

export const loader = async ({ context }: Route.LoaderArgs) => {
  const user = getUser(context);
  return { user };
};

export default function HomePage({ loaderData }: Route.ComponentProps) {
  const { user } = loaderData;
  return (
    <div>
      You are signed in as {user.fullName} with email {user.email}
    </div>
  );
}
