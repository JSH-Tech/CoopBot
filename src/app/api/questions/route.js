import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const questions = await prisma.repertoireFAQ.findMany({
    include: {
      modificateur: true,
    },
    orderBy: {
      id: "desc",
    },
  });

  return NextResponse.json(questions);
}

export async function POST(request) {
  let data = await request.json();

  const { question, reponse, categorie, moderateur_id, type_reponse } = data;

  if (!question || !reponse || !categorie || !moderateur_id || !type_reponse) {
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
}
