import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";
import { TypeScriptConfig } from "next/dist/server/config-shared";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      firstName?: string | null;
      lastName?: string | null;
      email?: string | null;
      image?: string | null;
      username?: string;
      accessToken?: string;
    };
  }

  interface User {
    id: string;
    dni?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    phone?: string | null;
    email?: string | null;
    image?: string | null;
    username?: string;
    accessToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    firstName?: string | null;
    lastName?: string | null;
    username?: string;
    dni?: string | null;
    phone?: string | null;
    accessToken?: string;
  }
}
