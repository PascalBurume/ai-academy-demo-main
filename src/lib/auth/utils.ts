import { auth } from "./auth-config";
import { UserRole } from "@prisma/client";
import { redirect } from "next/navigation";

// Get the session on the server side
export async function getSession() {
  return await auth();
}

// Check if the user is authenticated
export async function getCurrentUser() {
  const session = await getSession();
  return session?.user;
}

// Role-based access control middleware
export async function checkRole(allowedRoles: UserRole[]) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/signin");
  }

  if (!allowedRoles.includes(user.role as UserRole)) {
    redirect("/unauthorized");
  }

  return user;
}

// Check if user is authenticated, if not redirect to signin
export async function requireAuth() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/signin");
  }

  return user;
}

// Check if user is already authenticated, redirect to dashboard if true
export async function isAuthenticated() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return false;
}
