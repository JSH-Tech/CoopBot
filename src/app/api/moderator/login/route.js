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
    response.cookies.set("moderator_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 4,
      path: "/",
    });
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
  const cookieStore = await cookies();
  const token = cookieStore.get("moderator_token")?.value;
  if (!token) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  try {
    const decoded = verify(token, process.env.JWT_SECRET);
    return NextResponse.json({ authenticated: true, user: decoded });
  } catch (error) {
    console.error("Error verifying token:", error);
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
