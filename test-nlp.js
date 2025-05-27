/**
 * Script de test pour démontrer les fonctionnalités Natural.js
 * Exécutez: node test-nlp.js
 */

import { NLPProcessor } from './src/utils/nlp.js';
import { NLP_CONFIG } from './src/config/nlp.js';

const nlp = new NLPProcessor();

// Données de test simulées
const testKnowledge = [
  {
    question: "Quels sont les horaires d'ouverture ?",
    reponse: "Nous sommes ouverts du lundi au vendredi de 8h à 18h."
  },
  {
    question: "Comment puis-je contacter le service client ?",
    reponse: "Vous pouvez nous contacter par téléphone au 01 23 45 67 89 ou par email à contact@example.com."
  },
  {
    question: "Où vous trouvez-vous ?",
    reponse: "Notre adresse est 123 Rue de la Paix, 75001 Paris."
  },
  {
    question: "Quels sont vos tarifs ?",
    reponse: "Nos tarifs varient selon les services. Contactez-nous pour un devis personnalisé."
  },
  {
    question: "Proposez-vous des formations ?",
    reponse: "Oui, nous proposons des formations professionnelles sur demande."
  }
];

// Questions de test
const testQuestions = [
  "À quelle heure ouvrez-vous ?",
  "Comment vous contacter ?",
  "Quelle est votre adresse ?",
  "Combien ça coûte ?",
  "Formation disponible ?",
  "Avez-vous des cours ?"
];

console.log("🧠 Test de l'intégration Natural.js");
console.log("=====================================\n");

// Test de chaque question
testQuestions.forEach((question, index) => {
  console.log(`📝 Test ${index + 1}: "${question}"`);
  console.log("─".repeat(50));
  
  // Prétraitement
  const processed = nlp.preprocessText(question);
  console.log(`🔧 Texte prétraité: "${processed}"`);
  
  // Type de question
  const questionType = nlp.detectQuestionType(question);
  console.log(`🏷️  Type de question: ${questionType}`);
  
  // Analyse de sentiment
  const sentiment = nlp.analyzeSentiment(question);
  console.log(`😊 Sentiment: ${sentiment.sentiment} (score: ${sentiment.score.toFixed(3)})`);
  
  // Recherche de correspondance
  const result = nlp.findBestMatch(question, testKnowledge);
  const quality = nlp.evaluateMatchQuality(result.score);
  
  console.log(`📊 Scores individuels:`);
  console.log(`   - TF-IDF: ${(result.individual.tfidf.score * 100).toFixed(1)}%`);
  console.log(`   - Jaro-Winkler: ${(result.individual.jaroWinkler.score * 100).toFixed(1)}%`);
  console.log(`   - Levenshtein: ${(result.individual.levenshtein.score * 100).toFixed(1)}%`);
  console.log(`🎯 Score combiné: ${(result.score * 100).toFixed(1)}% (${quality})`);
  
  if (result.question) {
    console.log(`❓ Question correspondante: "${result.question}"`);
    console.log(`💬 Réponse: "${result.answer}"`);
  } else {
    console.log(`❌ Aucune correspondance trouvée`);
  }
  
  console.log("\n");
});

// Test des seuils de confiance
console.log("🎚️  Test des seuils de confiance:");
console.log("─".repeat(30));
console.log(`Minimum: ${NLP_CONFIG.confidence.minimum}`);
console.log(`Bon: ${NLP_CONFIG.confidence.good}`);
console.log(`Excellent: ${NLP_CONFIG.confidence.excellent}`);
console.log("");

console.log("⚖️  Pondération des méthodes:");
console.log("─".repeat(30));
console.log(`TF-IDF: ${NLP_CONFIG.weights.tfidf * 100}%`);
console.log(`Jaro-Winkler: ${NLP_CONFIG.weights.jaroWinkler * 100}%`);
console.log(`Levenshtein: ${NLP_CONFIG.weights.levenshtein * 100}%`);
console.log("");

console.log("✅ Tests terminés !");
