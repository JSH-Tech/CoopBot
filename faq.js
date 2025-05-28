import { PrismaClient } from "@prisma/client";

// Initialisation du client Prisma
const prisma = new PrismaClient();

export default async function handler(req, res) {
  // Gestionnaire principal pour les requêtes FAQ

  // Récupérer toutes les FAQ avec recherche et filtre par catégorie
  if (req.method === "GET" && !req.query.id) {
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

      return res.status(200).json(faqs);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Créer une nouvelle FAQ
  if (req.method === "POST") {
    try {
      const { question, answer, category } = req.body;

      if (!question || !answer) {
        return res
          .status(400)
          .json({ error: "Question and answer are required" });
      }

      const faq = await prisma.fAQ.create({
        data: { question, answer, category },
      });

      return res.status(201).json(faq);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Récupérer une FAQ spécifique
  if (req.method === "GET" && req.query.id) {
    try {
      const { id } = req.query;
      const faq = await prisma.fAQ.findUnique({
        where: { id: parseInt(id) },
      });

      if (!faq) {
        return res.status(404).json({ error: "FAQ not found" });
      }

      return res.status(200).json(faq);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Mettre à jour une FAQ existante
  if (req.method === "PUT") {
    try {
      const { id } = req.query;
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

      return res.status(200).json(faq);
    } catch (error) {
      if (error.code === "P2025") {
        return res.status(404).json({ error: "FAQ not found" });
      }
      return res.status(500).json({ error: error.message });
    }
  }

  // Supprimer une FAQ
  if (req.method === "DELETE") {
    try {
      const { id } = req.query;
      await prisma.fAQ.delete({
        where: { id: parseInt(id) },
      });

      return res.status(204).end();
    } catch (error) {
      if (error.code === "P2025") {
        return res.status(404).json({ error: "FAQ not found" });
      }
      return res.status(500).json({ error: error.message });
    }
  }

  // Gestion des méthodes non autorisées
  return res.status(405).json({ error: "Method not allowed" });
}
