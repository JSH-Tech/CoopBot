import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const body = await req.json();
    const { nom, email, programme, session, question, reponse } = body;

    if (!nom || !email || !programme || !session || !question || !reponse) {
      return NextResponse.json({ error: "Tous les champs sont requis" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Adresse e-mail invalide" }, { status: 400 });
    }

    // Vérifie si l’utilisateur existe
    let user = await prisma.utilisateur.findUnique({ where: { email } });

    if (!user) {
      user = await prisma.utilisateur.create({
        data: { nom, email, programme, session, role: "etudiant" },
      });
    }

    // Enregistre l’interaction
    await prisma.interaction.create({
      data: {
        utilisateur_id: user.id,
        question_posee: question,
        reponse_envoyee: reponse,
      },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Erreur interaction:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// GET: Récupérer la liste des interactions
export async function GET() {
  try {
    const interactions = await prisma.interaction.findMany({
      include: {
        utilisateur: true,
      },
      orderBy: {
        heure_date: "desc",
      },
    });

    return NextResponse.json(interactions, { status: 200 });
  } catch (error) {
    console.error("Erreur lors de la récupération des interactions:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
