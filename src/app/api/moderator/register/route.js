import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    let requestBody;
    try {
      requestBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Format de requête invalide" },
        { status: 400 }
      );
    }

    const { nom, email, mot_de_passe } = requestBody;

    if (!nom || !email || !mot_de_passe) {
      return NextResponse.json(
        { error: "Tous les champs sont requis" },
        { status: 400 }
      );
    }

    // Vérifier si l'email existe déjà
    const existingUser = await prisma.utilisateur.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Cet email est déjà utilisé" },
        { status: 400 }
      );
    }

    // Hasher le mot de passe
    const hashedPassword = await hash(mot_de_passe, 10);

    // Créer l'utilisateur modérateur
    const newModerator = await prisma.utilisateur.create({
      data: {
        nom,
        email,
        mot_de_passe: hashedPassword,
        role: "moderateur",
        date_derniere_connexion: new Date(),
      },
    });

    // Retourner l'utilisateur sans le mot de passe
    const { mot_de_passe: _, ...moderatorWithoutPassword } = newModerator;

    return NextResponse.json(moderatorWithoutPassword, { status: 201 });
  } catch (error) {
    console.error("Error creating moderator:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la création du modérateur" },
      { status: 500 }
    );
  }
}
