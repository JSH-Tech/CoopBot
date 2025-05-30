import { PrismaClient } from "../src/generated/prisma/client.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const prisma = new PrismaClient();

function parseFAQFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    const lines = content
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line);

    const faqs = [];
    let i = 0;
    let currentCategory = "Général"; // Catégorie par défaut

    while (i < lines.length) {
      const line = lines[i];

      // Si c'est une ligne qui n'est pas une question (pas de point d'interrogation)
      // et qui n'est pas un commentaire, c'est potentiellement une catégorie
      if (!line.endsWith("?") && !line.startsWith("//")) {
        // Si la ligne est en texte normal (pas trop longue) et sans ponctuation,
        // on la considère comme une catégorie
        if (line.length < 50 && !line.includes(".") && !line.includes(",")) {
          currentCategory = line;
          i++;
          continue;
        }
      }

      // Si c'est une question (se termine par ?)
      if (line.endsWith("?")) {
        const question = line;
        i++;

        // Collecter la réponse jusqu'à la prochaine question
        let reponse = "";
        while (
          i < lines.length &&
          !lines[i].endsWith("?") &&
          (lines[i].includes(".") ||
            lines[i].includes(",") ||
            reponse === "" ||
            lines[i].length > 50)
        ) {
          if (reponse) reponse += " ";
          reponse += lines[i];
          i++;
        }

        if (reponse.trim()) {
          faqs.push({
            question: question,
            reponse: reponse.trim(),
            categorie: currentCategory,
            type_reponse: "standard",
          });
        }
      } else {
        i++;
      }
    }

    return faqs;
  } catch (error) {
    console.error("Erreur lors de la lecture du fichier FAQ:", error);
    return [];
  }
}

async function main() {
  console.log("Début du seeding...");

  // Hasher les mots de passe avec bcrypt
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash("admin123", saltRounds);

  console.log("Créer les utilisateurs modérateurs...");

  // 1. Créer des utilisateurs modérateurs
  const moderateur = await prisma.utilisateur.upsert({
    where: { email: "jabirkagone6@gmail.com" },
    update: {
      mot_de_passe: hashedPassword, // Mettre à jour le mot de passe si l'utilisateur existe déjà
    },
    create: {
      nom: "Admin Principal",
      email: "jabirkagone6@gmail.com",
      mot_de_passe: hashedPassword,
      role: "moderateur",
      date_derniere_connexion: new Date(),
    },
  });

  // 3. Lire et parser le fichier FAQ
  const faqFilePath = path.join(__dirname, "faq.txt");
  const faqsFromFile = parseFAQFile(faqFilePath);

  // 4. Ajouter les FAQs du fichier
  for (const faqData of faqsFromFile) {
    await prisma.repertoireFAQ.create({
      data: {
        ...faqData,
        moderateur_id: moderateur.id, // Assigner à un modérateur
      },
    });
  }

  console.log("Seeding terminé avec succès !");
  console.log(`${faqsFromFile.length} FAQs ajoutées depuis le fichier`);
}

main()
  .catch((e) => {
    console.error("Erreur pendant le seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
