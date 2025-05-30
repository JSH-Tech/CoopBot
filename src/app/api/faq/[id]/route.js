import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req, context) {
  const { params } = await context;
  const id = Number(params.id);
  if (!id) return NextResponse.json({ error: "ID invalide" }, { status: 400 });

  const faq = await prisma.repertoireFAQ.findUnique({ where: { id } });
  if (!faq)
    return NextResponse.json({ error: "FAQ non trouvée" }, { status: 404 });
  return NextResponse.json(faq);
}

export async function PUT(req, context) {
  const { params } = await context;
  const id = Number(params.id);
  const body = await req.json();
  const { question, reponse } = body;

  const updated = await prisma.repertoireFAQ.update({
    where: { id },
    data: { question, reponse },
  });
  return NextResponse.json(updated);
}

export async function DELETE(req, context) {
  const { params } = await context;
  const id = Number(params.id);

  await prisma.repertoireFAQ.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
