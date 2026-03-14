import { UserRole } from "@prisma/client";
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    role?: UserRole;
    experience?: string | null;
    bio?: string | null;
  }

  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: UserRole;
      experience?: string | null;
      bio?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role?: UserRole;
    experience?: string | null;
    bio?: string | null;
  }
}
