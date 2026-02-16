import { createContext, RouterContextProvider } from "react-router";

type UserContext = {
  userId: string; // UUID from users.id
  clerkUserId: string;
  email: string;
  fullName: string;
};

export const userContext = createContext<UserContext | null>(null);

export const getUser = (context: Readonly<RouterContextProvider>) => {
  const user = context.get(userContext);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};
