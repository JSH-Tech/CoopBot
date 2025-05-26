import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req, context) {
  const { params } = await context;
  const id = Number(params.id);
  if (!id) return NextResponse.json({ error: "ID invalide" }, { status: 400 });

  try {
    const faq = await prisma.repertoireFAQ.findUnique({ where: { id } });
    if (!faq) return NextResponse.json({ error: "FAQ non trouvée" }, { status: 404 });
    return NextResponse.json(faq);
  } catch (error) {
    console.error("Erreur GET :", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function PUT(req, context) {
  const { params } = await context;
  const id = Number(params.id);
  const body = await req.json();
  const { question, reponse } = body;

  try {
    const updated = await prisma.repertoireFAQ.update({
      where: { id },
      data: { question, reponse },
    });
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Erreur PUT :", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  const { params } = await context;
  const id = Number(params.id);

  try {
    await prisma.repertoireFAQ.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur DELETE :", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
