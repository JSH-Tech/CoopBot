import { NextResponse } from "next/server";
import { verify } from "jsonwebtoken";

// Importation des modules nécessaires
// Définition des routes protégées et des routes d'authentification
const protectedRoutes = ["/questions-list", "/add-question"];

const authRoutes = ["/"];

// Vérification de la présence de la variable d'environnement JWT_SECRET
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is not set");
}

// Middleware principal pour gérer les requêtes
export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Ne pas intercepter les routes API
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  const token = request.cookies.get("moderator_token")?.value;
  console.log(`Middleware - Route: ${pathname}, Token présent: ${!!token}`);

  // Vérification si la route est protégée
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname.startsWith(route) || pathname === route
  );

  // Redirection vers la page de connexion si le token est manquant ou invalide
  if (isProtectedRoute) {
    if (!token) {
      console.log(`Accès refusé à ${pathname} - Pas de token`);
      return NextResponse.redirect(new URL("/", request.url));
    }

    try {
      verify(token, process.env.JWT_SECRET);
      console.log(`Accès autorisé à ${pathname} - Token valide`);
      return NextResponse.next();
    } catch (error) {
      console.error("Token verification failed:", error.message);
      console.log(`Accès refusé à ${pathname} - Token invalide`);
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  // Vérification si la route est une route d'authentification
  const isAuthRoute = authRoutes.some(
    (route) => pathname.startsWith(route) || pathname === route
  );

  // Redirection vers la liste des questions si l'utilisateur est déjà authentifié
  if (isAuthRoute && token) {
    try {
      verify(token, process.env.JWT_SECRET);
      return NextResponse.redirect(new URL("/questions-list", request.url));
    } catch (error) {
      console.error("Erreur capturée dans le middleware :", error);
      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

// Configuration des routes correspondantes au middleware
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
    "/questions-list/:path*",
    "/add-question/:path*",
    "/moderator/reset-password/:path*",
    "/moderator/verify-code/:path*",
    "/moderator/forgot-password/:path*",
  ],
};
