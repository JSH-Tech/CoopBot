import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function DELETE(req, context) {
  const { id } = await context.params;

  if (!id || isNaN(id)) {
    return NextResponse.json({ error: "ID invalide" }, { status: 400 });
  }
  const deleted = await prisma.interaction.delete({
    where: { id: Number(id) },
  });

  return NextResponse.json(
    { message: "Interaction supprimée avec succès", interaction: deleted },
    { status: 200 }
  );
}
