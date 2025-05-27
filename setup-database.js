/**
 * Script pour configurer la base de données avec un modérateur et importer les FAQ
 * Exécutez: node setup-database.js
 */

import { PrismaClient } from "@prisma/client";
import { readFileSync } from "fs";
import { join } from "path";

const prisma = new PrismaClient();

// Parse le fichier FAQ
function parseFAQFile(content) {
  const lines = content
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line);

  const faqs = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Ignore les titres de section
    if (!line.includes("?")) {
      i++;
      continue;
    }

    // Si c'est une question (se termine par ?)
    if (line.endsWith("?")) {
      const question = line;
      i++;

      // Collecter la réponse jusqu'à la prochaine question
      let reponse = "";
      while (i < lines.length && !lines[i].endsWith("?")) {
        if (lines[i].trim()) {
          reponse += (reponse ? " " : "") + lines[i];
        }
        i++;
      }

      if (question && reponse) {
        faqs.push({
          question: question.trim(),
          reponse: reponse.trim(),
        });
      }
    } else {
      i++;
    }
  }

  return faqs;
}

// Détecte la catégorie basée sur les mots-clés
function detectCategory(question, reponse) {
  const text = (question + " " + reponse).toLowerCase();

  const categoryKeywords = {
    ADMISSION: ["admission", "postuler", "inscription", "retirer", "conditions", "mode coopératif"],
    PREPARATION: ["atelier", "préparation", "cv", "lettre", "entrevue", "module", "pigeonnier"],
    PLACEMENT: ["placement", "stage", "coop", "emploi", "travail", "poste", "recherche", "blitz"],
    TIMING: ["trimestre", "session", "durée", "heures", "séquence", "cheminement", "quand", "420"],
    FEES: ["frais", "coût", "payer", "facturation", "350", "prix", "remboursement"],
    INTERNATIONAL: ["international", "permis", "ircc", "étranger", "résidence", "citoyen"],
    REQUIREMENTS: ["exigences", "conditions", "obligatoire", "minimum", "requis", "nécessaire"],
    LOCATION: ["bureau", "campus", "adresse", "b1015", "c1080", "rendez-vous"],
    CONTACT: ["contacter", "conseillère", "équipe", "communication", "téléphone"],
    SALARY: ["salaire", "rémunération", "commission", "paye", "minimum"],
  };

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      return category;
    }
  }

  return "GENERAL";
}

async function setupDatabase() {
  try {
    console.log("🚀 Configuration de la base de données...");

    // 1. Créer un modérateur par défaut
    console.log("👤 Création du modérateur par défaut...");
    
    // Vérifie si le modérateur existe déjà
    let moderator = await prisma.utilisateur.findFirst({
      where: { role: 'moderateur' }
    });

    if (!moderator) {
      moderator = await prisma.utilisateur.create({
        data: {
          nom: "Modérateur COOP",
          email: "moderateur@collegelacite.ca",
          mot_de_passe: "temp123", // À changer en production
          programme: "Administration",
          session: "Automne 2024",
          role: "moderateur",
          date_derniere_connexion: new Date(),
        },
      });
      console.log(`✅ Modérateur créé avec ID: ${moderator.id}`);
    } else {
      console.log(`✅ Modérateur existant trouvé avec ID: ${moderator.id}`);
    }

    // 2. Importer les FAQ
    console.log("📚 Importation des données FAQ...");

    // Lit le fichier FAQ
    const faqPath = join(process.cwd(), "prisma", "faq.txt");
    const content = readFileSync(faqPath, "utf-8");

    // Parse le contenu
    const faqs = parseFAQFile(content);
    console.log(`📖 ${faqs.length} questions trouvées dans le fichier`);

    // Vide la table FAQ existante
    await prisma.repertoireFAQ.deleteMany();
    console.log("🗑️  Données FAQ existantes supprimées");

    // Insère les nouvelles données
    const insertData = faqs.map((faq) => ({
      question: faq.question,
      reponse: faq.reponse,
      categorie: detectCategory(faq.question, faq.reponse),
      moderateur_id: moderator.id,
      type_reponse: "standard",
    }));

    await prisma.repertoireFAQ.createMany({
      data: insertData,
    });

    console.log("✅ FAQ importées avec succès !");

    // 3. Affiche le résumé
    const categoryCounts = {};
    insertData.forEach((item) => {
      categoryCounts[item.categorie] = (categoryCounts[item.categorie] || 0) + 1;
    });

    console.log("\n📊 Répartition par catégorie:");
    Object.entries(categoryCounts).forEach(([category, count]) => {
      console.log(`   ${category}: ${count} questions`);
    });

    // 4. Affiche quelques exemples
    console.log("\n📝 Exemples importés:");
    insertData.slice(0, 5).forEach((item, index) => {
      console.log(`${index + 1}. [${item.categorie}] ${item.question}`);
      console.log(`   → ${item.reponse.substring(0, 80)}...`);
      console.log("");
    });

    console.log("🎉 Configuration terminée avec succès !");

  } catch (error) {
    console.error("❌ Erreur lors de la configuration:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// Exécute la configuration
setupDatabase();
