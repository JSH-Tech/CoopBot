import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const questions = await prisma.repertoireFAQ.findMany({
      include: {
        modificateur: true,
      },
      orderBy: {
        id: "desc",
      },
    });

    return NextResponse.json(questions);
  } catch (error) {
    console.error("Error fetching questions:", error);
    return NextResponse.json(
      {
        error: "Une erreur est survenue lors de la récupération des questions",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    let data;
    try {
      data = await request.json();
    } catch (jsonError) {
      console.error("Failed to parse request body as JSON:", jsonError);
      return NextResponse.json(
        { error: "Format de requête invalide" },
        { status: 400 }
      );
    }

    const { question, reponse, categorie, moderateur_id, type_reponse } = data;

    if (
      !question ||
      !reponse ||
      !categorie ||
      !moderateur_id ||
      !type_reponse
    ) {
      return NextResponse.json(
        { error: "Tous les champs sont requis" },
        { status: 400 }
      );
    }

    const newQuestion = await prisma.repertoireFAQ.create({
      data: {
        question,
        reponse,
        categorie,
        moderateur_id,
        type_reponse,
      },
      include: {
        modificateur: true,
      },
    });

    return NextResponse.json(newQuestion, { status: 201 });
  } catch (error) {
    console.error("Error creating question:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la création de la question" },
      { status: 500 }
    );
  }
}
