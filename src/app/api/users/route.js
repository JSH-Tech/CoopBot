import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

// POST: Créer un nouvel utilisateur
export async function POST(request) {
  let data = await request.json();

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
}
