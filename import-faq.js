/**
 * Script pour importer les données FAQ du fichier faq.txt vers la base de données
 * Exécutez: node import-faq.js
 */

import { PrismaClient } from "./src/generated/prisma/index.js";
import { readFileSync } from "fs";
import { join } from "path";

const prisma = new PrismaClient();

// Parse le fichier FAQ avec les catégories
function parseFAQFile(content) {
  const lines = content
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line);
  const faqs = [];
  let currentCategory = "GENERAL";
  let currentQuestion = null;
  let currentAnswer = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Skip filepath comment
    if (line.startsWith("// filepath:")) continue;

    // Détecte les titres de catégorie (lignes sans ? et pas trop longues)
    if (!line.includes("?") && line.length < 50 && !line.includes(" ")) {
      currentCategory = line.toUpperCase().replace(/\s+/g, "_");
      continue;
    }

    // Détecte une nouvelle question (contient ?)
    if (line.includes("?")) {
      // Sauvegarde la question précédente si elle existe
      if (currentQuestion && currentAnswer.length > 0) {
        faqs.push({
          question: currentQuestion,
          reponse: currentAnswer.join(" "),
          category: currentCategory,
        });
      }

      // Commence une nouvelle question
      currentQuestion = line;
      currentAnswer = [];
    } else if (currentQuestion) {
      // Continue de construire la réponse
      currentAnswer.push(line);
    }
  }

  // Ajoute la dernière question si elle existe
  if (currentQuestion && currentAnswer.length > 0) {
    faqs.push({
      question: currentQuestion,
      reponse: currentAnswer.join(" "),
      category: currentCategory,
    });
  }

  return faqs;
}

// Détermine la catégorie automatiquement basée sur les mots-clés
function detectCategory(question, reponse) {
  const text = (question + " " + reponse).toLowerCase();

  const categoryKeywords = {
    ADMISSION: [
      "admission",
      "postuler",
      "inscription",
      "retirer",
      "conditions",
    ],
    PREPARATION: [
      "atelier",
      "préparation",
      "cv",
      "lettre",
      "entrevue",
      "module",
    ],
    PLACEMENT: [
      "placement",
      "stage",
      "coop",
      "emploi",
      "travail",
      "poste",
      "recherche",
    ],
    TIMING: [
      "trimestre",
      "session",
      "durée",
      "heures",
      "séquence",
      "cheminement",
    ],
    FEES: [
      "frais",
      "coût",
      "payer",
      "facturation",
      "350",
      "prix",
      "remboursement",
    ],
    INTERNATIONAL: ["international", "permis", "ircc", "étranger", "résidence"],
    REQUIREMENTS: [
      "exigences",
      "conditions",
      "obligatoire",
      "minimum",
      "requis",
    ],
    LOCATION: ["bureau", "campus", "adresse", "b1015", "c1080", "rendez-vous"],
    CONTACT: ["contacter", "conseillère", "équipe", "communication"],
    SALARY: ["salaire", "rémunération", "commission", "paye", "minimum"],
  };

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      return category;
    }
  }

  return "GENERAL";
}

async function importFAQ() {
  try {
    console.log("🔄 Importation des données FAQ...");

    // Lit le fichier FAQ
    const faqPath = join(process.cwd(), "prisma", "faq.txt");
    const content = readFileSync(faqPath, "utf-8");

    // Parse le contenu
    const faqs = parseFAQFile(content);
    console.log(`📖 ${faqs.length} questions trouvées dans le fichier`);

    // Vide la table existante
    await prisma.RepertoireFAQ.deleteMany();
    console.log("🗑️  Données existantes supprimées"); // Insère les nouvelles données avec catégories automatiques
    const insertData = faqs.map((faq) => ({
      question: faq.question,
      reponse: faq.reponse,
      categorie: detectCategory(faq.question, faq.reponse),
      moderateur_id: 1, // ID du modérateur par défaut
      type_reponse: "standard",
    }));

    await prisma.RepertoireFAQ.createMany({
      data: insertData,
    });

    console.log("✅ Importation terminée !"); // Affiche le résumé par catégorie
    const categoryCounts = {};
    insertData.forEach((item) => {
      categoryCounts[item.categorie] =
        (categoryCounts[item.categorie] || 0) + 1;
    });

    console.log("\n📊 Répartition par catégorie:");
    Object.entries(categoryCounts).forEach(([category, count]) => {
      console.log(`   ${category}: ${count} questions`);
    });

    // Affiche quelques exemples
    console.log("\n📝 Exemples importés:");
    insertData.slice(0, 3).forEach((item, index) => {
      console.log(`${index + 1}. [${item.categorie}] ${item.question}`);
      console.log(`   → ${item.reponse.substring(0, 100)}...`);
    });
  } catch (error) {
    console.error("❌ Erreur lors de l'importation:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// Exécute l'importation
importFAQ();
