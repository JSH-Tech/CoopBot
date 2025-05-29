import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import { verify } from "jsonwebtoken";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { token, password } = await request.json();

    console.log("Received payload:", { token, password });

    // Vérifier le token
    let decoded;
    try {
      decoded = verify(token, process.env.JWT_SECRET);
      console.log("Decoded token:", decoded);
    } catch (error) {
      console.error("Token verification failed:", error);
      return NextResponse.json(
        { error: "Token invalide ou expiré" },
        { status: 400 }
      );
    }

    // Hasher le nouveau mot de passe
    const hashedPassword = await hash(password, 10);
    console.log("Hashed password:", hashedPassword);

    // Mettre à jour le mot de passe dans la base de données
    await prisma.Utilisateur.update({
      where: { email: decoded.email },
      data: { mot_de_passe: hashedPassword },
    });

    console.log("Password updated successfully for email:", decoded.email);
    return NextResponse.json({ message: "Mot de passe réinitialisé avec succès" });
  } catch (error) {
    console.error("Error resetting password:", error);
    return NextResponse.json(
      { error: "Erreur lors de la réinitialisation du mot de passe" },
      { status: 500 }
    );
  }
}
