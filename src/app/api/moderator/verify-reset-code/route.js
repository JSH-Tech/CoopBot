import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import { verify } from "jsonwebtoken";
import { sign } from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "cle_secret_par_defaut";

export async function POST(request) {
  try {
    const { resetToken, code } = await request.json();

    if (!resetToken || !code) {
      return NextResponse.json(
        { error: "Token et code requis" },
        { status: 400 }
      );
    }

    try {
      // Vérifier le token et le code
      let decoded = verify(resetToken, JWT_SECRET);

      // Vérifier si le code correspond
      if (decoded.resetCode !== code) {
        return NextResponse.json(
          { error: "Code de vérification incorrect" },
          { status: 400 }
        );
      }

      // Vérifier si l'utilisateur existe et est un modérateur
      const user = await prisma.utilisateur.findUnique({
        where: { email: decoded.email },
        select: {
          id: true,
          email: true,
          nom: true,
          role: true,
        },
      });

      if (!user || user.role !== "moderateur") {
        return NextResponse.json(
          { error: "Utilisateur non trouvé ou non autorisé" },
          { status: 404 }
        );
      }

      // Générer un token pour la réinitialisation du mot de passe
      const passwordResetToken = sign(
        {
          id: user.id,
          email: user.email,
        },
        JWT_SECRET,
        { expiresIn: "15m" } // Validité de 15 minutes pour changer le mot de passe
      );

      return NextResponse.json({
        message: "Code vérifié avec succès",
        token: passwordResetToken,
      });
    } catch (jwtError) {
      console.error("JWT Error:", jwtError);
      return NextResponse.json(
        { error: "Token invalide ou expiré" },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
