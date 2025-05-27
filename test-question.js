const { NLPProcessor } = require('./src/utils/nlp.js');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const nlpProcessor = new NLPProcessor();

async function testSpecificQuestion() {
  try {
    console.log('🔍 Test de la question spécifique...\n');
    
    const question = "Si je suis étudiant.e international.e, est-ce que je peux me trouver un COOP ?";
    console.log(`Question: "${question}"\n`);
    
    // Récupérer toutes les FAQs de la base de données
    const faqs = await prisma.fAQ.findMany();
    console.log(`📊 Nombre de FAQs dans la base: ${faqs.length}\n`);
    
    // Traiter la question avec NLP
    const results = nlpProcessor.findBestMatches(question, faqs);
    
    console.log('📈 Résultats NLP:');
    results.forEach((result, index) => {
      console.log(`\n${index + 1}. Score: ${result.confidence.toFixed(3)}`);
      console.log(`   Question: ${result.question.substring(0, 100)}...`);
      console.log(`   Catégorie: ${result.category}`);
      console.log(`   Algorithmes:`);
      console.log(`   - TF-IDF: ${result.algorithms.tfidf.toFixed(3)}`);
      console.log(`   - Jaro-Winkler: ${result.algorithms.jaroWinkler.toFixed(3)}`);
      console.log(`   - Levenshtein: ${result.algorithms.levenshtein.toFixed(3)}`);
    });
    
    // Rechercher spécifiquement les questions contenant "international"
    console.log('\n🌍 Questions contenant "international":');
    const internationalQuestions = faqs.filter(faq => 
      faq.question.toLowerCase().includes('international') ||
      faq.answer.toLowerCase().includes('international')
    );
    
    internationalQuestions.forEach((faq, index) => {
      console.log(`\n${index + 1}. ${faq.question}`);
      console.log(`   Réponse: ${faq.answer.substring(0, 150)}...`);
    });
    
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testSpecificQuestion();
