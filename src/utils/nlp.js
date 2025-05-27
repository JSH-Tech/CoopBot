import natural from "natural";
import {
  NLP_CONFIG,
  FRENCH_STOPWORDS,
  QUESTION_TYPES,
  EDUCATIONAL_CATEGORIES,
  NEGATION_WORDS,
  EDUCATIONAL_SYNONYMS,
} from "../config/nlp.js";

const {
  TfIdf,
  PorterStemmer,
  WordTokenizer,
  SentimentAnalyzer,
  stemmer,
  JaroWinklerDistance,
  LevenshteinDistance,
} = natural;

export class NLPProcessor {
  constructor() {
    this.tokenizer = new WordTokenizer();
    this.tfidf = new TfIdf();
    this.analyzer = new SentimentAnalyzer(
      NLP_CONFIG.sentiment.language,
      stemmer,
      NLP_CONFIG.sentiment.algorithm
    );
  }

  // Nettoie et tokenise le texte avec configuration avancée
  preprocessText(text) {
    if (!text) return "";

    let processed = text;

    // Applique les options de prétraitement
    if (NLP_CONFIG.preprocessing.toLowerCase) {
      processed = processed.toLowerCase();
    }

    if (NLP_CONFIG.preprocessing.removeAccents) {
      processed = processed.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    if (NLP_CONFIG.preprocessing.removePunctuation) {
      processed = processed.replace(/[^\w\s]/g, " ");
    }

    // Normalise les espaces
    processed = processed.replace(/\s+/g, " ").trim();

    // Tokenise
    let tokens = this.tokenizer.tokenize(processed) || [];

    // Filtre les mots trop courts et les mots vides
    tokens = tokens.filter(
      (token) =>
        token.length >= NLP_CONFIG.preprocessing.minTokenLength &&
        !FRENCH_STOPWORDS.includes(token)
    );

    // Applique le stemming si activé
    if (NLP_CONFIG.preprocessing.stemming) {
      tokens = tokens.map((token) => PorterStemmer.stem(token));
    }

    return tokens.join(" ");
  }

  // Détecte le type de question
  detectQuestionType(question) {
    const lowerQuestion = question.toLowerCase();

    for (const [type, keywords] of Object.entries(QUESTION_TYPES)) {
      for (const keyword of keywords) {
        if (lowerQuestion.includes(keyword)) {
          return type;
        }
      }
    }

    return "GENERAL";
  }

  // Détecte les catégories éducatives dans la question
  detectEducationalCategories(question) {
    const lowerQuestion = question.toLowerCase();
    const detectedCategories = [];

    for (const [category, config] of Object.entries(EDUCATIONAL_CATEGORIES)) {
      for (const keyword of config.keywords) {
        if (lowerQuestion.includes(keyword)) {
          detectedCategories.push({
            category,
            keyword,
            weight: config.weight,
          });
          break; // Une seule détection par catégorie
        }
      }
    }

    return detectedCategories;
  }

  // Détecte la présence de négations
  detectNegation(question) {
    const lowerQuestion = question.toLowerCase();
    return NEGATION_WORDS.some((word) => lowerQuestion.includes(word));
  }

  // Expanse les synonymes pour améliorer la recherche
  expandSynonyms(text) {
    let expandedText = text.toLowerCase();

    for (const [word, synonyms] of Object.entries(EDUCATIONAL_SYNONYMS)) {
      for (const synonym of synonyms) {
        if (expandedText.includes(synonym)) {
          expandedText += ` ${word}`;
        }
      }
    }

    return expandedText;
  }

  // Prétraitement amélioré avec expansion des synonymes
  preprocessTextWithSynonyms(text) {
    if (!text) return "";

    // D'abord expanse les synonymes
    const expandedText = this.expandSynonyms(text);

    // Ensuite applique le prétraitement normal
    return this.preprocessText(expandedText);
  }

  // Calcule la similarité TF-IDF avec configuration
  calculateTfIdfSimilarity(userQuestion, knowledgeBase) {
    this.tfidf = new TfIdf();

    const processedQuestions = knowledgeBase.map((item) =>
      this.preprocessText(item.question)
    );

    processedQuestions.forEach((question) => {
      this.tfidf.addDocument(question);
    });

    const processedUserQuestion = this.preprocessText(userQuestion);

    let maxScore = 0;
    let bestIndex = -1;

    this.tfidf.tfidfs(processedUserQuestion, (i, score) => {
      if (score > maxScore) {
        maxScore = score;
        bestIndex = i;
      }
    });

    return {
      score: maxScore,
      index: bestIndex,
      answer: bestIndex >= 0 ? (knowledgeBase[bestIndex].answer || knowledgeBase[bestIndex].reponse) : null,
      question: bestIndex >= 0 ? knowledgeBase[bestIndex].question : null,
    };
  }

  // TF-IDF avec expansion des synonymes pour le contexte éducatif
  calculateTfIdfSimilarityWithSynonyms(userQuestion, knowledgeBase) {
    this.tfidf = new TfIdf();

    const processedQuestions = knowledgeBase.map((item) =>
      this.preprocessTextWithSynonyms(item.question)
    );

    processedQuestions.forEach((question) => {
      this.tfidf.addDocument(question);
    });

    const processedUserQuestion = this.preprocessTextWithSynonyms(userQuestion);

    let maxScore = 0;
    let bestIndex = -1;

    this.tfidf.tfidfs(processedUserQuestion, (i, score) => {
      if (score > maxScore) {
        maxScore = score;
        bestIndex = i;
      }
    });

    return {
      score: maxScore,
      index: bestIndex,
      answer: bestIndex >= 0 ? (knowledgeBase[bestIndex].answer || knowledgeBase[bestIndex].reponse) : null,
      question: bestIndex >= 0 ? knowledgeBase[bestIndex].question : null,
    };
  }

  // Calcule la distance de Jaro-Winkler
  calculateJaroWinklerSimilarity(userQuestion, knowledgeBase) {
    const processedUserQuestion = this.preprocessText(userQuestion);

    let maxSimilarity = 0;
    let bestIndex = -1;

    knowledgeBase.forEach((item, index) => {
      const processedQuestion = this.preprocessText(item.question);
      const similarity = JaroWinklerDistance(
        processedUserQuestion,
        processedQuestion
      );

      if (similarity > maxSimilarity) {
        maxSimilarity = similarity;
        bestIndex = index;
      }
    });

    return {
      score: maxSimilarity,
      index: bestIndex,
      answer: bestIndex >= 0 ? (knowledgeBase[bestIndex].answer || knowledgeBase[bestIndex].reponse) : null,
      question: bestIndex >= 0 ? knowledgeBase[bestIndex].question : null,
    };
  }

  // Calcule la distance de Levenshtein
  calculateLevenshteinSimilarity(userQuestion, knowledgeBase) {
    const processedUserQuestion = this.preprocessText(userQuestion);

    let minDistance = Infinity;
    let bestIndex = -1;

    knowledgeBase.forEach((item, index) => {
      const processedQuestion = this.preprocessText(item.question);
      const distance = LevenshteinDistance(
        processedUserQuestion,
        processedQuestion
      );

      if (distance < minDistance) {
        minDistance = distance;
        bestIndex = index;
      }
    });

    const maxLength = Math.max(
      processedUserQuestion.length,
      bestIndex >= 0
        ? this.preprocessText(knowledgeBase[bestIndex].question).length
        : 0
    );
    const similarity = maxLength > 0 ? 1 - minDistance / maxLength : 0;

    return {
      score: similarity,
      index: bestIndex,
      answer: bestIndex >= 0 ? (knowledgeBase[bestIndex].answer || knowledgeBase[bestIndex].reponse) : null,
      question: bestIndex >= 0 ? knowledgeBase[bestIndex].question : null,
    };
  }
  // Combine plusieurs méthodes avec la configuration des poids et catégories éducatives
  findBestMatch(userQuestion, knowledgeBase) {
    const questionType = this.detectQuestionType(userQuestion);
    const educationalCategories =
      this.detectEducationalCategories(userQuestion);
    const hasNegation = this.detectNegation(userQuestion);

    // Utilise le prétraitement avec synonymes pour une meilleure correspondance
    const tfidfResult = this.calculateTfIdfSimilarityWithSynonyms(
      userQuestion,
      knowledgeBase
    );
    const jaroResult = this.calculateJaroWinklerSimilarity(
      userQuestion,
      knowledgeBase
    );
    const levenshteinResult = this.calculateLevenshteinSimilarity(
      userQuestion,
      knowledgeBase
    ); // Utilise les poids de la configuration avec boost pour les catégories éducatives
    const combinedScores = knowledgeBase.map((item, index) => {
      const tfidfScore = tfidfResult.index === index ? tfidfResult.score : 0;
      const jaroScore = jaroResult.index === index ? jaroResult.score : 0;
      const levenshteinScore =
        levenshteinResult.index === index ? levenshteinResult.score : 0;

      let baseScore =
        tfidfScore * NLP_CONFIG.weights.tfidf +
        jaroScore * NLP_CONFIG.weights.jaroWinkler +
        levenshteinScore * NLP_CONFIG.weights.levenshtein; // Applique le boost des catégories éducatives
      let categoryBoost = 1.0;
      for (const categoryInfo of educationalCategories) {
        if (
          item.question.toLowerCase().includes(categoryInfo.keyword) ||
          (item.answer &&
            item.answer.toLowerCase().includes(categoryInfo.keyword)) ||
          (item.reponse &&
            item.reponse.toLowerCase().includes(categoryInfo.keyword))
        ) {
          categoryBoost = Math.max(categoryBoost, categoryInfo.weight);
        }
      }

      // Pénalité pour négation mal gérée
      if (
        hasNegation &&
        !item.question.toLowerCase().includes("ne") &&
        !item.question.toLowerCase().includes("pas")
      ) {
        categoryBoost *= 0.8;
      }

      return baseScore * categoryBoost;
    });

    const maxScore = Math.max(...combinedScores);
    const bestIndex = combinedScores.indexOf(maxScore);

    return {
      score: maxScore,
      index: bestIndex,
      answer: bestIndex >= 0 ? (knowledgeBase[bestIndex].answer || knowledgeBase[bestIndex].reponse) : null,
      question: bestIndex >= 0 ? knowledgeBase[bestIndex].question : null,
      questionType,
      educationalCategories,
      hasNegation,
      individual: {
        tfidf: tfidfResult,
        jaroWinkler: jaroResult,
        levenshtein: levenshteinResult,
      },
    };
  }

  // Analyse le sentiment avec configuration
  analyzeSentiment(text) {
    if (!NLP_CONFIG.sentiment.enabled) {
      return { score: 0, sentiment: "neutral" };
    }

    const tokens = this.tokenizer.tokenize(text.toLowerCase());
    const score = this.analyzer.getSentiment(tokens);

    let sentiment = "neutral";
    if (score > 0.1) sentiment = "positive";
    else if (score < -0.1) sentiment = "negative";

    return { score, sentiment };
  }

  // Évalue la qualité de la correspondance
  evaluateMatchQuality(score) {
    if (score >= NLP_CONFIG.confidence.excellent) return "excellent";
    if (score >= NLP_CONFIG.confidence.good) return "good";
    if (score >= NLP_CONFIG.confidence.minimum) return "acceptable";
    return "poor";
  }

  // Obtient le message approprié selon la qualité
  getResponseMessage(score, answer) {
    const quality = this.evaluateMatchQuality(score);

    switch (quality) {
      case "poor":
        return NLP_CONFIG.messages.lowConfidence;
      case "acceptable":
        return answer || NLP_CONFIG.messages.noMatch;
      default:
        return answer;
    }
  }
}
