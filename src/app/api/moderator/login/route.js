import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import { compare } from "bcrypt";
import { cookies } from "next/headers";
import { sign, verify } from "jsonwebtoken";

const prisma = new PrismaClient();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is not set");
}

export async function POST(request) {
  try {
    // Parsing de la requête
    let requestBody;
    try {
      requestBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Format de requête invalide" },
        { status: 400 }
      );
    }

    const { email, mot_de_passe } = requestBody;

    if (!email || !mot_de_passe) {
      return NextResponse.json(
        { error: "Email et mot de passe requis" },
        { status: 400 }
      );
    }

    const user = await prisma.utilisateur.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        nom: true,
        role: true,
        mot_de_passe: true,
        date_derniere_connexion: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Email ou mot de passe incorrect" },
        { status: 401 }
      );
    }

    if (!user.mot_de_passe) {
      return NextResponse.json(
        { error: "Compte non configuré correctement" },
        { status: 400 }
      );
    }

    if (user.role !== "moderateur") {
      return NextResponse.json(
        { error: "Accès non autorisé" },
        { status: 403 }
      );
    }

    const passwordValid = await compare(mot_de_passe, user.mot_de_passe);

    if (!passwordValid) {
      return NextResponse.json(
        { error: "Email ou mot de passe incorrect" },
        { status: 401 }
      );
    }

    await prisma.utilisateur.update({
      where: { id: user.id },
      data: {
        date_derniere_connexion: new Date(),
      },
    });

    const token = sign(
      {
        id: user.id,
        email: user.email,
        nom: user.nom,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "4h" }
    );

    const { mot_de_passe: _, ...userWithoutPassword } = user;
    // Build response and set cookie so browser can store the JWT
    const response = NextResponse.json(
      { message: "Connexion réussie", user: userWithoutPassword },
      { status: 200 }
    );

    // Configurer le cookie avec des options appropriées
    response.cookies.set({
      name: "moderator_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 4, // 4 heures en secondes
      path: "/",
    });

    console.log("Cookie set successfully");
    return response;
  } catch (error) {
    console.error("Error logging in:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la connexion" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// GET: Vérifier l'authentification via le token en cookie
export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("moderator_token")?.value;

    // Log pour déboguer
    console.log("GET /api/moderator/login - Token présent:", !!token);

    if (!token) {
      // Retourne une réponse correctement formatée même en cas d'échec
      return NextResponse.json(
        { authenticated: false, message: "No token found" },
        { status: 401 }
      );
    }

    try {
      const decoded = verify(token, process.env.JWT_SECRET);
      console.log("Token verified successfully");

      // Retourner une réponse avec les données utilisateur et statut 200
      return NextResponse.json(
        { authenticated: true, user: decoded },
        { status: 200 }
      );
    } catch (error) {
      console.error("Error verifying token:", error);

      // Retourner une réponse d'erreur bien formatée
      return NextResponse.json(
        { authenticated: false, message: "Invalid token" },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error("Unexpected error in GET /api/moderator/login:", error);
    return NextResponse.json(
      { authenticated: false, message: "Server error" },
      { status: 500 }
    );
  }
}
