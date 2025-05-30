import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  // Récupérer toutes les FAQ avec recherche et filtre par catégorie
  if (req.method === "GET" && !req.query.id) {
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

    return res.status(200).json(faqs);
  }

  // Créer une nouvelle FAQ
  if (req.method === "POST") {
    const { question, answer, category } = req.body;

    if (!question || !answer) {
      return res
        .status(400)
        .json({ error: "La question et la réponse sont requises" });
    }

    const faq = await prisma.fAQ.create({
      data: { question, answer, category },
    });

    return res.status(201).json(faq);
  }

  // Récupérer une FAQ spécifique
  if (req.method === "GET" && req.query.id) {
    const { id } = req.query;
    const faq = await prisma.fAQ.findUnique({
      where: { id: parseInt(id) },
    });

    if (!faq) {
      return res.status(404).json({ error: "FAQ non trouvée" });
    }

    return res.status(200).json(faq);
  }

  // Mettre à jour une FAQ existante
  if (req.method === "PUT") {
    const { id } = req.query;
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

    return res.status(200).json(faq);
  }

  // Supprimer une FAQ
  if (req.method === "DELETE") {
    const { id } = req.query;
    await prisma.fAQ.delete({
      where: { id: parseInt(id) },
    });

    return res.status(204).end();
  }

  // Gestion des méthodes non autorisées
  return res.status(405).json({ error: "Méthode non autorisée" });
}
