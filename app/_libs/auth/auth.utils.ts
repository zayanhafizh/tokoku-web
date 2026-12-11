import { CookiesOptions, PagesOptions } from "@auth/core/types";
import { CredentialsSignin, NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { JWT } from "next-auth/jwt";
import { BackendAuthResponse, GetterOptions } from "../../_types/auth.type";

class LoginError extends CredentialsSignin {
  constructor(message: string) {
    super(message);
    this.code = message;
  }
}

export const AccessTokenExpiredError = "ACCESS_TOKEN_EXPIRED" as const;

export function getPagesOptions(): Partial<PagesOptions> {
  return {
    signIn: "/login",
    signOut: "/login",
    error: "/login",
  };
}

export function getCookiesOptions({
  appId,
  nextAuthUrl,
}: GetterOptions): Partial<CookiesOptions> {
  const useSecureCookies = nextAuthUrl.startsWith("https://");
  const cookiePrefix = useSecureCookies ? `__S-${appId}-` : `${appId}-`;

  return {
    sessionToken: {
      name: `${cookiePrefix}sest`,
      options: {
        path: "/",
        sameSite: "lax",
        httpOnly: true,
        secure: useSecureCookies,
      },
    },
    callbackUrl: {
      name: `${cookiePrefix}cburl`,
      options: {
        path: "/",
        sameSite: "lax",
        httpOnly: true,
        secure: useSecureCookies,
      },
    },
    csrfToken: {
      name: `${cookiePrefix}rft`,
      options: {
        path: "/",
        sameSite: "lax",
        httpOnly: true,
        secure: useSecureCookies,
      },
    },
  };
}

function parseJwtExpiry(token: string): number {
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString());
    return (payload.exp ?? 0) * 1000;
  } catch {
    return 0;
  }
}

export function getNextAuthConfig(options: GetterOptions): NextAuthConfig {
  const { backendHost } = options;

  return {
    providers: [
      Credentials({
        id: "credentials",
        name: "Credentials",
        credentials: {
          email: { label: "Email", type: "email" },
          password: { label: "Password", type: "password" },
        },
        async authorize(credentials) {
          if (!credentials?.email || !credentials?.password) {
            return null;
          }

          const response = await fetch(`${backendHost}/v1/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            const message = Array.isArray(err?.message) ? err.message.join("; ") : err?.message;
            throw new LoginError(message || "Login gagal");
          }

          const { data }: BackendAuthResponse = await response.json();

          return {
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            accessToken: data.accessToken,
            expiresAt: parseJwtExpiry(data.accessToken),
          };
        },
      }),
    ],

    cookies: getCookiesOptions(options),

    pages: getPagesOptions(),

    callbacks: {
      async jwt({ token, user }): Promise<JWT> {
        if (user) {
          const u = user as typeof user & { accessToken: string; expiresAt: number };

          return {
            accessToken: u.accessToken,
            expiresAt: u.expiresAt,
            user: { id: u.id!, name: u.name!, email: u.email! },
          };
        }

        // Backend tokoku tidak menyediakan refresh token, jadi sesi diakhiri saat access token habis.
        if (Date.now() >= (token.expiresAt ?? 0)) {
          return { ...token, error: AccessTokenExpiredError };
        }

        return token;
      },

      session({ session, token }) {
        session.user = token.user;
        session.accessToken = token.accessToken;
        session.accessTokenExpiresAt = token.expiresAt;
        session.error = token.error;

        return session;
      },

      authorized() {
        return true;
      },
    },

    debug: process.env.NODE_ENV === "development",
  };
}
