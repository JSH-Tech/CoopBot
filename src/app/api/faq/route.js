import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const faqs = await prisma.repertoireFAQ.findMany({
    orderBy: {
      id: "desc",
    },
  });

  return NextResponse.json(faqs, { status: 200 });
}

export async function POST(req) {
  const body = await req.json();
  const { question, reponse, categorie, type_reponse, moderateur_id } = body;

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
}
