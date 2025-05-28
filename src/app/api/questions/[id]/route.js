import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(request, { params }) {
  const { id } = await params;
  const numericId = parseInt(id);

  if (isNaN(numericId)) {
    return NextResponse.json(
      { error: "ID de question invalide" },
      { status: 400 }
    );
  }

  try {
    const question = await prisma.repertoireFAQ.findUnique({
      where: { id: numericId },
      include: {
        modificateur: true,
      },
    });

    if (!question) {
      return NextResponse.json(
        { error: "Question non trouvée" },
        { status: 404 }
      );
    }

    return NextResponse.json(question);
  } catch (error) {
    console.error("Error fetching question:", error);
    return NextResponse.json(
      {
        error: "Une erreur est survenue lors de la récupération de la question",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const numericId = parseInt(id);

  if (isNaN(numericId)) {
    return NextResponse.json(
      { error: "ID de question invalide" },
      { status: 400 }
    );
  }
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

    if (!question && !reponse && !categorie && !type_reponse) {
      return NextResponse.json(
        { error: "Au moins un champ à modifier est requis" },
        { status: 400 }
      );
    }

    // Vérifier d'abord si la question existe
    const existingQuestion = await prisma.repertoireFAQ.findUnique({
      where: { id: numericId },
    });

    if (!existingQuestion) {
      return NextResponse.json(
        { error: "Question non trouvée" },
        { status: 404 }
      );
    }

    const updatedQuestion = await prisma.repertoireFAQ.update({
      where: { id: numericId },
      data: {
        question: question || existingQuestion.question,
        reponse: reponse || existingQuestion.reponse,
        categorie: categorie || existingQuestion.categorie,
        moderateur_id: moderateur_id || existingQuestion.moderateur_id,
        type_reponse: type_reponse || existingQuestion.type_reponse,
      },
      include: {
        modificateur: true,
      },
    });

    return NextResponse.json(updatedQuestion);
  } catch (error) {
    console.error("Error updating question:", error);
    return NextResponse.json(
      {
        error: "Une erreur est survenue lors de la mise à jour de la question",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const numericId = parseInt(id);

  if (isNaN(numericId)) {
    return NextResponse.json(
      { error: "ID de question invalide" },
      { status: 400 }
    );
  }

  try {
    await prisma.repertoireFAQ.delete({
      where: { id: numericId },
    });

    return NextResponse.json(
      { message: "Question supprimée avec succès" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting question:", error);
    return NextResponse.json(
      {
        error: "Une erreur est survenue lors de la suppression de la question",
      },
      { status: 500 }
    );
  }
}
