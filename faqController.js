import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Récupérer toutes les FAQs avec filtrage par recherche et catégorie
exports.getAllFAQs = async (req, res) => {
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
};

// Créer une nouvelle FAQ
exports.createFAQ = async (req, res) => {
  const { question, answer, category } = req.body;

  if (!question || !answer) {
    return res
      .status(400)
      .json({ error: "La question et la réponse sont requises" });
  }

  const faq = await prisma.fAQ.create({
    data: { question, answer, category },
  });

  res.status(201).json(faq);
};

// Récupérer une FAQ spécifique
exports.getFAQ = async (req, res) => {
  const { id } = req.params;
  const faq = await prisma.fAQ.findUnique({
    where: { id: parseInt(id) },
  });

  if (!faq) {
    return res.status(404).json({ error: "FAQ non trouvée" });
  }

  res.json(faq);
};

// Mettre à jour une FAQ existante
exports.updateFAQ = async (req, res) => {
  const { id } = req.params;
  const { question, answer, category } = req.body;

  if (!question || !answer) {
    return res
      .status(400)
      .json({ error: "La question et la réponse sont requises" });
  }

  const faq = await prisma.fAQ.update({
    where: { id: parseInt(id) },
    data: { question, answer, category },
  });

  res.json(faq);
};

// Supprimer une FAQ
exports.deleteFAQ = async (req, res) => {
  const { id } = req.params;
  await prisma.fAQ.delete({
    where: { id: parseInt(id) },
  });

  res.status(204).send();
};
