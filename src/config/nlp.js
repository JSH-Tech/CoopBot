/**
 * Configuration pour l'optimisation de Natural.js dans le chatbot éducatif
 */

export const NLP_CONFIG = {
  // Seuils de confiance ajustés pour le contexte éducatif
  confidence: {
    minimum: 0.15, // Seuil minimum plus élevé pour éviter les fausses réponses
    good: 0.45, // Seuil pour une bonne correspondance
    excellent: 0.75, // Seuil pour une excellente correspondance
  },

  // Pondération des méthodes de similarité
  weights: {
    tfidf: 0.6, // TF-IDF plus important pour les termes techniques
    jaroWinkler: 0.25, // Jaro-Winkler pour les variations d'orthographe
    levenshtein: 0.15, // Levenshtein moins important
  },

  // Prétraitement du texte adapté au français éducatif
  preprocessing: {
    minTokenLength: 2, // Longueur minimale des mots
    removeAccents: true, // Important pour le français
    toLowerCase: true, // Convertir en minuscules
    removePunctuation: true, // Supprimer la ponctuation
    stemming: true, // Appliquer le stemming français
    removeNumbers: false, // Garder les nombres (heures, frais, etc.)
  },

  // Messages de réponse par défaut adaptés au contexte éducatif
  messages: {
    noMatch:
      "Je ne trouve pas d'information correspondante dans notre base de connaissances. Pourriez-vous reformuler votre question ou contacter directement le bureau COOP ?",
    noData: "Notre base de connaissances est temporairement indisponible.",
    error: "Une erreur technique s'est produite. Veuillez réessayer plus tard.",
    lowConfidence:
      "Je ne suis pas certain de bien comprendre votre question. Pourriez-vous être plus spécifique ?",
    categoryHelp:
      "Voici les principales catégories d'informations disponibles : Admission COOP, Ateliers de préparation, Recherche de placement, Stages, Frais, Étudiants internationaux.",
  },

  // Analyse de sentiment
  sentiment: {
    enabled: true,
    language: "English", // Natural.js ne supporte que l'anglais pour AFINN
    algorithm: "afinn",
  },

  // Mode debug
  debug: {
    enabled: process.env.NODE_ENV === "development",
    includeScores: true,
    includeProcessedText: true,
    showCategories: true,
  },
};

// Mots vides français étendus pour le contexte éducatif
export const FRENCH_STOPWORDS = [
  "le",
  "de",
  "un",
  "à",
  "être",
  "et",
  "en",
  "avoir",
  "que",
  "pour",
  "dans",
  "ce",
  "il",
  "une",
  "sur",
  "avec",
  "ne",
  "se",
  "pas",
  "tout",
  "plus",
  "par",
  "grand",
  "me",
  "même",
  "te",
  "des",
  "ta",
  "mon",
  "son",
  "mes",
  "tes",
  "ses",
  "notre",
  "votre",
  "leur",
  "du",
  "au",
  "aux",
  "ces",
  "mais",
  "ou",
  "où",
  "donc",
  "or",
  "ni",
  "car",
  "si",
  "comme",
  "quand",
  "comment",
  "pourquoi",
  "qui",
  "quoi",
  "dont",
  "très",
  "bien",
  "encore",
  "ici",
  "là",
  "maintenant",
  "alors",
  "ainsi",
  "donc",
  "cela",
  "cette",
  "celui",
  "celle",
  "ceux",
  "celles",
  "la",
  "les",
  "sa",
  "ses",
];

// Types de questions fréquentes dans le contexte éducatif
export const QUESTION_TYPES = {
  WHAT: ["que", "quoi", "qu'est-ce", "quel", "quelle", "quels", "quelles"],
  WHO: ["qui"],
  WHERE: ["où", "dans quel", "quel endroit", "quel bureau"],
  WHEN: ["quand", "à quelle", "quel moment", "quelle date", "combien de temps"],
  WHY: ["pourquoi", "pour quelle raison"],
  HOW: ["comment", "de quelle manière", "de quelle façon"],
  HOW_MUCH: ["combien", "quel prix", "coût", "frais", "tarif", "montant"],
  YES_NO: ["est-ce que", "puis-je", "peut-on", "est-il possible"],
  CONDITION: ["si", "dans le cas où", "suppose que"],
};

// Catégories spécifiques au programme COOP et éducatif
export const EDUCATIONAL_CATEGORIES = {
  ADMISSION: {
    keywords: [
      "admission",
      "postuler",
      "inscription",
      "candidature",
      "retrait",
      "conditions",
    ],
    weight: 1.2, // Boost pour les questions d'admission
  },
  PREPARATION: {
    keywords: [
      "atelier",
      "préparation",
      "cv",
      "lettre",
      "entrevue",
      "formation",
      "module",
    ],
    weight: 1.1,
  },
  PLACEMENT: {
    keywords: [
      "placement",
      "stage",
      "coop",
      "emploi",
      "travail",
      "poste",
      "recherche",
    ],
    weight: 1.3, // Boost élevé car c'est le cœur du programme
  },
  TIMING: {
    keywords: [
      "trimestre",
      "session",
      "durée",
      "heures",
      "séquence",
      "cheminement",
      "quand",
    ],
    weight: 1.1,
  },
  FEES: {
    keywords: [
      "frais",
      "coût",
      "payer",
      "facturation",
      "350",
      "prix",
      "remboursement",
    ],
    weight: 1.0,
  },
  INTERNATIONAL: {
    keywords: [
      "international",
      "permis",
      "ircc",
      "étranger",
      "résidence",
      "citoyen",
    ],
    weight: 1.2,
  },
  REQUIREMENTS: {
    keywords: [
      "exigences",
      "conditions",
      "obligatoire",
      "minimum",
      "requis",
      "nécessaire",
    ],
    weight: 1.1,
  },
  LOCATION: {
    keywords: ["bureau", "campus", "adresse", "b1015", "c1080", "rendez-vous"],
    weight: 1.0,
  },
  CONTACT: {
    keywords: [
      "contacter",
      "conseillère",
      "équipe",
      "communication",
      "téléphone",
      "email",
    ],
    weight: 1.0,
  },
  SALARY: {
    keywords: ["salaire", "rémunération", "commission", "paye", "minimum"],
    weight: 1.1,
  },
};

// Mots-clés de négation pour améliorer la compréhension
export const NEGATION_WORDS = [
  "ne",
  "pas",
  "non",
  "aucun",
  "aucune",
  "jamais",
  "personne",
  "rien",
  "nulle",
  "sans",
];

// Synonymes courants dans le contexte éducatif
export const EDUCATIONAL_SYNONYMS = {
  coop: ["coopératif", "stage", "placement"],
  étudiant: ["élève", "apprenant"],
  programme: ["formation", "cours", "cursus"],
  trimestre: ["session", "semestre"],
  conseiller: ["conseillère", "accompagnateur"],
  employeur: ["entreprise", "organisation", "compagnie"],
  cv: ["curriculum", "candidature"],
  entrevue: ["entretien", "interview"],
};
