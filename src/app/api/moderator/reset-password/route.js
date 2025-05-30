import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import { verify } from "jsonwebtoken";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

export async function POST(request) {
  const { token, password } = await request.json();

  // Vérifier le token
  let decoded = verify(token, process.env.JWT_SECRET);

  // Hasher le nouveau mot de passe
  const hashedPassword = await hash(password, 10);

  // Mettre à jour le mot de passe dans la base de données
  await prisma.Utilisateur.update({
    where: { email: decoded.email },
    data: { mot_de_passe: hashedPassword },
  });

  return NextResponse.json({
    message: "Mot de passe réinitialisé avec succès",
  });
}
