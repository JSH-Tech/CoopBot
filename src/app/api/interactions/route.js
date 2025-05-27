import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Format de requête invalide" },
        { status: 400 }
      );
    }

    const { nom, email, programme, session, question, reponse } = body;

    if (!nom || !email || !programme || !session || !question || !reponse) {
      return NextResponse.json(
        { error: "Tous les champs sont requis" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Adresse e-mail invalide" },
        { status: 400 }
      );
    }

    // Vérifie si l’utilisateur existe
    let user = await prisma.utilisateur.findUnique({ where: { email } });

    if (!user) {
      user = await prisma.utilisateur.create({
        data: { nom, email, programme, session, role: "etudiant" },
      });
    }

    // Enregistre l’interaction
    await prisma.interaction.create({
      data: {
        utilisateur_id: user.id,
        question_posee: question,
        reponse_envoyee: reponse,
      },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Erreur interaction:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// GET: Récupérer la liste des interactions avec pagination
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;
    const search = searchParams.get("q") || "";
    const email = searchParams.get("email") || "";

    // Calculate skip
    const skip = (page - 1) * limit;

    // Prepare where clause
    let where = {};
    if (search) {
      where.OR = [
        { question_posee: { contains: search, mode: "insensitive" } },
        { reponse_envoyee: { contains: search, mode: "insensitive" } },
      ];
    }
    if (email) {
      where.utilisateur = {
        email: { contains: email, mode: "insensitive" },
      };
    }

    // Get total count
    const total = await prisma.interaction.count({ where });

    // Get paginated interactions
    const interactions = await prisma.interaction.findMany({
      where,
      include: {
        utilisateur: true,
      },
      orderBy: {
        heure_date: "desc",
      },
      skip,
      take: limit,
    });

    return NextResponse.json({
      interactions,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des interactions:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
