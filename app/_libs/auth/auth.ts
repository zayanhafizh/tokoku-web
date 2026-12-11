import NextAuth from "next-auth";
import { getNextAuthConfig } from "./auth.utils";

const options = {
  appId: "tokoku",
  backendHost: process.env.NEXT_PUBLIC_BACKEND_HOST || "",
  nextAuthUrl: process.env.AUTH_URL || "",
};

export const { handlers, signIn, signOut, auth } = NextAuth(getNextAuthConfig(options));
