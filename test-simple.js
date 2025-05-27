import { NLPProcessor } from "./src/utils/nlp.js";

const nlpProcessor = new NLPProcessor();

// Test simple avec les données de FAQ
const testFAQs = [
  {
    id: 1,
    question:
      "Si je suis étudiant.e international.e, est-ce que je peux me trouver un COOP ?",
    answer:
      "Oui, absolument. Beaucoup l'ont déjà fait. Cependant, tu verras que beaucoup de postes au gouvernement provincial et fédéral ne sont pas accessibles aux étudiants internationaux. La raison est qu'un poste étudiant demande déjà un processus d'évaluation de la sécurité et seuls les processus pour les résidents permanents et citoyens canadiens sont possibles quelques mois avant le placement Coop. Si tu es étudiant international, vise surtout les entreprises privées et les organismes communautaires.",
    category: "INTERNATIONAL",
  },
  {
    id: 2,
    question: "Qu'est-ce que le programme COOP ?",
    answer:
      "Le programme COOP est un programme d'apprentissage intégré au travail.",
    category: "GENERAL",
  },
];

console.log("🔍 Test NLP avec question internationale...\n");

const question =
  "Si je suis étudiant.e international.e, est-ce que je peux me trouver un COOP ?";
console.log(`Question: "${question}"\n`);

const result = nlpProcessor.findBestMatch(question, testFAQs);

console.log("📈 Résultat complet:");
console.log(JSON.stringify(result, null, 2));

if (result && result.confidence !== undefined) {
  console.log(`\nScore: ${result.confidence.toFixed(3)}`);
  console.log(`Question trouvée: ${result.question}`);
  console.log(`Catégorie: ${result.category}`);
  if (result.algorithms) {
    console.log(`Algorithmes:`);
    console.log(`- TF-IDF: ${result.algorithms.tfidf.toFixed(3)}`);
    console.log(`- Jaro-Winkler: ${result.algorithms.jaroWinkler.toFixed(3)}`);
    console.log(`- Levenshtein: ${result.algorithms.levenshtein.toFixed(3)}`);
  }
} else {
  console.log("❌ Aucun résultat ou structure inattendue");
}

// Test avec une variation de la question
console.log("\n\n🔍 Test avec variation...\n");
const questionVariation = "étudiants internationaux COOP";
console.log(`Question: "${questionVariation}"\n`);

const result2 = nlpProcessor.findBestMatch(questionVariation, testFAQs);

console.log("📈 Résultat:");
console.log(`Score: ${result2.confidence.toFixed(3)}`);
console.log(`Question trouvée: ${result2.question}`);
console.log(`Catégorie: ${result2.category}`);
