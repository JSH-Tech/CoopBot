import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();
//// GET: Rechercher des interactions par question ou email
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");
  const email = searchParams.get("email");

  try {
    const interactions = await prisma.interaction.findMany({
      where: {
        AND: [
          query
            ? {
                OR: [
                  { question_posee: { contains: query, mode: "insensitive" } },
                  { reponse_envoyee: { contains: query, mode: "insensitive" } },
                ],
              }
            : {},
          email
            ? {
                utilisateur: {
                  email: {
                    equals: email,
                    mode: "insensitive",
                  },
                },
              }
            : {},
        ],
      },
      include: {
        utilisateur: true,
      },
    });

    return NextResponse.json(interactions, { status: 200 });
  } catch (error) {
    console.error("Erreur lors de la recherche :", error);
    return NextResponse.json(
      { error: "Erreur serveur lors de la recherche." },
      { status: 500 }
    );
  }
}
