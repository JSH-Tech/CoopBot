import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Initialisation du client Prisma

// Get all FAQs with search and category filter
exports.getAllFAQs = async (req, res) => {
  try {
    const { search, category } = req.query;
    let where = {};

    if (search) {
      where.OR = [
        { question: { contains: search, mode: "insensitive" } },
        { answer: { contains: search, mode: "insensitive" } },
      ];
    }
    if (category) {
      where.category = category;
    }

    const faqs = await prisma.fAQ.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    res.json(faqs);
  } catch (error) {
    // Gestion des erreurs lors de la récupération des FAQs
    res.status(500).json({ error: error.message });
  }
};

// Create new FAQ
exports.createFAQ = async (req, res) => {
  try {
    const { question, answer, category } = req.body;

    // Création d'une nouvelle FAQ avec validation des champs requis
    if (!question || !answer) {
      return res
        .status(400)
        .json({ error: "Question and answer are required" });
    }

    const faq = await prisma.fAQ.create({
      data: { question, answer, category },
    });

    res.status(201).json(faq);
  } catch (error) {
    // Gestion des erreurs lors de la création d'une FAQ
    res.status(500).json({ error: error.message });
  }
};

// Récupérer une FAQ spécifique
exports.getFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await prisma.fAQ.findUnique({
      where: { id: parseInt(id) },
    });

    if (!faq) {
      return res.status(404).json({ error: "FAQ not found" });
    }

    res.json(faq);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mettre à jour une FAQ existante
exports.updateFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer, category } = req.body;

    if (!question || !answer) {
      return res
        .status(400)
        .json({ error: "Question and answer are required" });
    }

    const faq = await prisma.fAQ.update({
      where: { id: parseInt(id) },
      data: { question, answer, category },
    });

    res.json(faq);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "FAQ not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

// Supprimer une FAQ
exports.deleteFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.fAQ.delete({
      where: { id: parseInt(id) },
    });

    res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "FAQ not found" });
    }
    res.status(500).json({ error: error.message });
  }
};
