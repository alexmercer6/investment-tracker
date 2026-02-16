import { SignIn } from "@clerk/react-router";
import { loggedInMiddleware } from "~/middleware/auth.middleware";
import type { MiddlewareFunction } from "react-router";

export const middleware: MiddlewareFunction[] = [loggedInMiddleware];

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center h-screen">
      <SignIn signUpUrl="/sign-up" />
    </div>
  );
}
