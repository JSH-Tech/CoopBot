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

    while (i < lines.length) {
      const line = lines[i];

      // Si c'est une question (se termine par ?)
      if (line.endsWith("?")) {
        const question = line;
        i++;

        // Collecter la réponse jusqu'à la prochaine question
        let reponse = "";
        while (i < lines.length && !lines[i].endsWith("?")) {
          if (reponse) reponse += " ";
          reponse += lines[i];
          i++;
        }

        if (reponse.trim()) {
          faqs.push({
            question: question,
            reponse: reponse.trim(),
            categorie: "COOP", // Catégorie fixe pour votre fichier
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
  const hashedPassword1 = await bcrypt.hash("admin123", saltRounds);
  const hashedPassword2 = await bcrypt.hash("support456", saltRounds);
  
  console.log("Créer les utilisateurs modérateurs...");
  console.log("Mot de passe pour admin@chatbot.com: admin123");

  // 1. Créer des utilisateurs modérateurs
  const moderateur1 = await prisma.utilisateur.upsert({
    where: { email: "admin@chatbot.com" },
    update: {
      mot_de_passe: hashedPassword1 // Mettre à jour le mot de passe si l'utilisateur existe déjà
    },
    create: {
      nom: "Admin Principal",
      email: "admin@chatbot.com",
      mot_de_passe: hashedPassword1,
      role: "moderateur",
      date_derniere_connexion: new Date()
    },
  });

  const moderateur2 = await prisma.utilisateur.upsert({
    where: { email: "support@chatbot.com" },
    update: {
      mot_de_passe: hashedPassword2
    },
    create: {
      nom: "Modérateur Support",
      email: "support@chatbot.com",
      mot_de_passe: hashedPassword2,
      role: "moderateur",
      date_derniere_connexion: new Date()
    },  });

  // 2. Créer des étudiants
  const hashedStudentPassword = await bcrypt.hash("etudiant123", saltRounds);
  console.log("Mot de passe pour etudiant1@example.com: etudiant123");
  
  const _etudiant1 = await prisma.utilisateur.upsert({
    where: { email: "etudiant1@example.com" },
    update: {
      mot_de_passe: hashedStudentPassword
    },
    create: {
      nom: "Jean Dupont",
      email: "etudiant1@example.com",
      mot_de_passe: hashedStudentPassword,
      programme: "Informatique",
      session: "Automne 2025",
      role: "etudiant",
      date_derniere_connexion: new Date()
    },
  });

  // 3. Lire et parser le fichier FAQ
  const faqFilePath = path.join(__dirname, "faq.txt"); // Placez votre fichier faq.txt dans le dossier prisma
  const faqsFromFile = parseFAQFile(faqFilePath);

  // 4. Ajouter les FAQs du fichier
  for (const faqData of faqsFromFile) {
    await prisma.repertoireFAQ.create({
      data: {
        ...faqData,
        moderateur_id: moderateur1.id, // Assigner à un modérateur
      },
    });
  }

  // 5. Ajouter quelques FAQs supplémentaires si nécessaire
  const faqsSupplementaires = [
    {
      question: "Comment contacter le support technique ?",
      reponse:
        "Vous pouvez nous contacter via le chat en direct ou par email à support@chatbot.com",
      categorie: "Support",
      moderateur_id: moderateur2.id,
      type_reponse: "standard",
    },
  ];

  for (const faqData of faqsSupplementaires) {
    await prisma.repertoireFAQ.create({
      data: faqData,
    });
  }

  console.log("Seeding terminé avec succès !");
  console.log(`${faqsFromFile.length} FAQs ajoutées depuis le fichier`);
  console.log(`${faqsSupplementaires.length} FAQs supplémentaires ajoutées`);
}

main()
  .catch((e) => {
    console.error("Erreur pendant le seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
