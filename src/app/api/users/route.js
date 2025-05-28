import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

// POST: Créer un nouvel utilisateur
export async function POST(request) {
  try {
    let data;
    try {
      data = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Format de requête invalide" },
        { status: 400 }
      );
    }

    const { name, session, programme, email } = data;
    if (!name || !email) {
      return NextResponse.json(
        { error: "Le nom et l'email sont requis" },
        { status: 400 }
      );
    }

    // Vérifier si l'utilisateur existe déjà
    let utilisateur = await prisma.utilisateur.findUnique({
      where: { email },
    });

    if (!utilisateur) {
      // Créer un nouvel utilisateur
      utilisateur = await prisma.utilisateur.create({
        data: {
          nom: name,
          email: email,
          programme: programme,
          session: session,
          role: "etudiant",
          date_derniere_connexion: new Date(),
        },
      });
    } else {
      // Mettre à jour les informations et la date de dernière connexion
      utilisateur = await prisma.utilisateur.update({
        where: { email },
        data: {
          nom: name,
          programme: programme,
          session: session,
          date_derniere_connexion: new Date(),
        },
      });
    }

    return NextResponse.json(utilisateur, { status: 201 });
  } catch (error) {
    console.error(
      "Erreur lors de la création/mise à jour de l'utilisateur:",
      error
    );
    return NextResponse.json(
      { error: "Erreur lors de la création ou de la mise à jour de l'utilisateur" },
      { status: 500 }
    );
  }
}
