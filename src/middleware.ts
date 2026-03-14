import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  });
  const pathname = req.nextUrl.pathname;

  // If user is not authenticated and trying to access a protected route
  if (
    !token &&
    (pathname.startsWith("/dashboard") ||
      pathname.startsWith("/profile") ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/mentor") ||
      pathname.startsWith("/courses/manage"))
  ) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  // Admin routes protection
  if (pathname.startsWith("/admin") && token?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }

  // Mentor routes protection - allow both mentors and admins
  if (
    pathname.startsWith("/mentor") &&
    token?.role !== "MENTOR" &&
    token?.role !== "ADMIN"
  ) {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }

  // Allow access to all other protected routes
  return NextResponse.next();
}

// Apply middleware to these paths
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/admin/:path*",
    "/mentor/:path*",
    "/courses/manage/:path*",
  ],
};
