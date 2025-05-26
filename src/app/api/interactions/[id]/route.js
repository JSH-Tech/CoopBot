import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// DELETE: Supprimer une interaction par ID
export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    // Vérifie si l'ID est valide
    if (!id || isNaN(id)) {
      return NextResponse.json(
        { error: "ID invalide" },
        { status: 400 }
      );
    }
    const deleted = await prisma.interaction.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json(
      { message: "Interaction supprimée avec succès", interaction: deleted },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur de suppression :", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression" },
      { status: 500 }
    );
  }
}
