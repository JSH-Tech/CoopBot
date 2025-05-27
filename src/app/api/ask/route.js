import { PrismaClient } from "../../../generated/prisma/client.js";
import { NextResponse } from "next/server";
import { NLPProcessor } from "../../../utils/nlp.js";
import { NLP_CONFIG } from "../../../config/nlp.js";

const prisma = new PrismaClient();
const nlp = new NLPProcessor();

export async function POST(request) {
  try {
    const { question } = await request.json();
    if (!question || question.trim() === "") {
      return NextResponse.json({ error: "Question requise" }, { status: 400 });
    } // Récupère les questions depuis la base
    const knowledge = await prisma.repertoireFAQ.findMany();
    if (knowledge.length === 0) {
      return NextResponse.json({
        answer: NLP_CONFIG.messages.noData,
      });
    }

    // Utilise le processeur NLP avancé pour trouver la meilleure correspondance
    const result = nlp.findBestMatch(question, knowledge);

    // Évalue la qualité et obtient la réponse appropriée
    const matchQuality = nlp.evaluateMatchQuality(result.score);
    const finalAnswer = nlp.getResponseMessage(result.score, result.answer);

    // Analyse optionnelle du sentiment
    const sentiment = nlp.analyzeSentiment(question);

    // Prépare la réponse selon le mode debug
    const response = {
      answer: finalAnswer,
      confidence: result.score,
      quality: matchQuality,
      matchedQuestion: result.question,
      questionType: result.questionType,
      sentiment: sentiment,
    };

    // Ajoute les informations de debug en mode développement
    if (NLP_CONFIG.debug.enabled) {
      response.debug = {
        methods: {
          tfidf: result.individual.tfidf.score,
          jaroWinkler: result.individual.jaroWinkler.score,
          levenshtein: result.individual.levenshtein.score,
        },
        combinedScore: result.score,
        thresholds: NLP_CONFIG.confidence,
        weights: NLP_CONFIG.weights,
      };

      if (NLP_CONFIG.debug.includeProcessedText) {
        response.debug.processedQuestion = nlp.preprocessText(question);
      }
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error("Erreur dans l'API ask:", error);
    return NextResponse.json(
      { error: NLP_CONFIG.messages.error },
      { status: 500 }
    );
  }
}
