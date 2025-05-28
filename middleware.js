import { NextResponse } from "next/server";
import { verify } from "jsonwebtoken";

const protectedRoutes = ["/questions-list", "/add-question"];

const authRoutes = ["/login-moderator"];

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is not set");
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("moderator_token")?.value;

  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname.startsWith(route) || pathname === route
  );

  const isAuthRoute = authRoutes.some(
    (route) => pathname.startsWith(route) || pathname === route
  );

  if (isProtectedRoute) {
    if (!token) {
      return NextResponse.redirect(new URL("/login-moderator", request.url));
    }

    try {
      verify(token, process.env.JWT_SECRET);
      return NextResponse.next();
    } catch (error) {
      console.error("Token verification failed:", error.message);
      return NextResponse.redirect(new URL("/login-moderator", request.url));
    }
  }

  if (isAuthRoute && token) {
    try {
      verify(token, process.env.JWT_SECRET);
      return NextResponse.redirect(new URL("/questions-list", request.url));
    } catch (error) {
      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/questions-list/:path*",
    "/add-question/:path*",
    "/login-moderator/:path*",
  ],
};
