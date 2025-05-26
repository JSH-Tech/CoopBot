import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// GET - Récupérer toutes les FAQs
export async function GET() {
  try {
    const faqs = await prisma.repertoireFAQ.findMany({
      orderBy: {
        id: "desc",
      },
    });

    return NextResponse.json(faqs, { status: 200 });
  } catch (error) {
    console.error("Erreur lors de la récupération des FAQs :", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// POST - Ajouter une nouvelle FAQ
export async function POST(req) {
  try {
    const body = await req.json();
    const { question, reponse, categorie, type_reponse, moderateur_id } = body;

    // Validation de base
    if (!question || !reponse || !type_reponse || !moderateur_id) {
      return NextResponse.json(
        { error: "Champs requis manquants." },
        { status: 400 }
      );
    }

    const newFAQ = await prisma.repertoireFAQ.create({
      data: {
        question,
        reponse,
        categorie,
        type_reponse,
        moderateur_id,
      },
    });

    return NextResponse.json(newFAQ, { status: 201 });
  } catch (error) {
    console.error("Erreur lors de l’ajout d’une FAQ :", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
