import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  export interface Session {
    user: User;
    accessToken?: string;
    accessTokenExpiresAt?: number;
    error?: string;
  }

  export interface User {
    id: string;
    name: string;
    email: string;
  }
}

declare module "next-auth/jwt" {
  export interface JWT {
    accessToken: string;
    expiresAt: number;
    user: User;
    error?: string;
  }
}
