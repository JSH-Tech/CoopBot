import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import { compare } from "bcrypt";
import { cookies } from "next/headers";
import { sign, verify } from "jsonwebtoken";

const prisma = new PrismaClient();

if (!process.env.JWT_SECRET) {
  throw new Error(".env JWT_SECRET pas encore cree");
}

export async function POST(request) {
  let requestBody = await request.json();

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
    return NextResponse.json({ error: "Accès non autorisé" }, { status: 403 });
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
  await prisma.$disconnect();
  return response;
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("moderator_token")?.value;

  if (!token) {
    return NextResponse.json(
      { authenticated: false, message: "Aucun token trouvé" },
      { status: 401 }
    );
  }

  const decoded = verify(token, process.env.JWT_SECRET);

  // Retourner une réponse avec les données utilisateur et statut 200
  return NextResponse.json(
    { authenticated: true, user: decoded },
    { status: 200 }
  );
}
