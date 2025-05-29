import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import { sign } from "jsonwebtoken";
import nodemailer from "nodemailer";
import crypto from "crypto";

const prisma = new PrismaClient();

// Durée de validité du code (5 minutes)
const CODE_EXPIRY_TIME = 5 * 60 * 1000; // 5 minutes en millisecondes

// Configuration du transporteur d'email (à ajuster selon votre configuration d'email)
const transporter = nodemailer.createTransport({
  service: "gmail", // Utilisez le service de votre choix (Gmail, SendGrid, etc.)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email requis" }, { status: 400 });
    }

    // Vérifier si l'utilisateur existe et est un modérateur
    const user = await prisma.utilisateur.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        nom: true,
        role: true,
      },
    });

    if (!user || user.role !== "moderateur") {
      // Pour des raisons de sécurité, ne pas indiquer si l'email existe ou pas
      return NextResponse.json(
        {
          message:
            "Si cet email est associé à un compte modérateur, vous recevrez un email avec les instructions pour réinitialiser votre mot de passe.",
        },
        { status: 200 }
      );
    }

    // Générer un code aléatoire à 6 chiffres
    const resetCode = crypto.randomInt(100000, 999999).toString();

    // Générer un token JWT contenant l'email et le code
    const resetToken = sign(
      {
        id: user.id,
        email: user.email,
        resetCode: resetCode,
        exp: Math.floor(Date.now() / 1000) + 5 * 60, // expire dans 5 minutes
      },
      process.env.JWT_SECRET
    ); // Envoyer l'email avec le code
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Réinitialisation de mot de passe - CoopBot",
      html: `
        <h1>Réinitialisation de mot de passe</h1>
        <p>Bonjour ${user.nom},</p>
        <p>Vous avez demandé la réinitialisation de votre mot de passe.</p>
        <p>Voici votre code de vérification: <strong>${resetCode}</strong></p>
        <p>Ce code est valide pendant 5 minutes.</p>
        <p>Si vous n'avez pas demandé cette réinitialisation, veuillez ignorer cet email.</p>
      `,
    });

    return NextResponse.json({
      message:
        "Si cet email est associé à un compte modérateur, vous recevrez un email avec les instructions pour réinitialiser votre mot de passe.",
      resetToken: resetToken,
    });
  } catch (error) {
    console.error("Error in forgot password:", error);
    return NextResponse.json(
      {
        error: "Une erreur est survenue lors de la demande de réinitialisation",
      },
      { status: 500 }
    );
  }
}
