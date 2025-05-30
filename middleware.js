import { NextResponse } from "next/server";
import { verify } from "jsonwebtoken";

const protectedRoutes = ["/questions-list", "/add-question", "/dashboard"];

const authRoutes = ["/"];

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is not set");
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  const token = request.cookies.get("moderator_token")?.value;

  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname.startsWith(route) || pathname === route
  );

  // Redirection vers la page de connexion si le token est manquant ou invalide
  if (isProtectedRoute) {
    if (!token) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    verify(token, process.env.JWT_SECRET);
    return NextResponse.next();
  }

  const isAuthRoute = authRoutes.some(
    (route) => pathname.startsWith(route) || pathname === route
  );

  // Redirection vers la liste des questions si l'utilisateur est déjà authentifié
  if (isAuthRoute && token) {
    verify(token, process.env.JWT_SECRET);
    return NextResponse.redirect(new URL("/questions-list", request.url));
  }

  return NextResponse.next();
}

// Configuration des routes correspondantes au middleware
export const config = {
  matcher: [
    "/questions-list/:path*",
    "/add-question/:path*",
    "/moderator/reset-password/:path*",
    "/moderator/verify-code/:path*",
    "/moderator/forgot-password/:path*",
  ],
};
