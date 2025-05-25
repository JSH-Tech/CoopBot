"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import QuestionResponseBar from "@/components/QuestionResponseBar";

const QuestionsList = () => {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Charger les données
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch("/api/FAQ");
        if (!res.ok) throw new Error("Erreur lors de la récupération des questions.");
        const data = await res.json();
        setQuestions(data);
        setFilteredQuestions(data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les questions.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // Filtrer selon recherche + catégorie
  useEffect(() => {
    let filtered = [...questions];

    if (searchTerm.trim()) {
      filtered = filtered.filter((q) =>
        q.question.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory && selectedCategory !== "Toutes") {
      filtered = filtered.filter((q) =>
        q.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    setFilteredQuestions(filtered);
  }, [searchTerm, selectedCategory, questions]);

  return (
    <div className="bg-white border border-gray-300 rounded-xl shadow p-5 w-full max-w-lg">
      {/* Titre + bouton Ajouter sur la même ligne */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-lg font-semibold">Liste des questions-réponses</p>
        <Link
          href="/add-question"
          className="flex gap-2 items-center p-2 rounded-2xl border border-gray-300 bg-white hover:shadow-lg hover:border-green-500 transition"
        >
          <span>Ajouter</span>
          <span className="flex justify-center items-center text-2xl h-[2rem] w-[2rem] rounded-full bg-green-600 text-white">+</span>
        </Link>
      </div>

      {/* Barre de recherche + filtre catégorie */}
      <div className="flex gap-4 mb-4">
        {/* Recherche */}
        <div className="flex items-center border border-gray-300 rounded-full px-3 py-1 w-full">
          <span className="text-gray-500 mr-2">🔍</span>
          <input
            type="text"
            placeholder="Rechercher"
            className="outline-none w-full text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Catégorie */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-gray-300 rounded-full px-4 py-1 text-sm w-full bg-white"
        >
          <option value="">Toutes</option>
          <option value="général">Général</option>
          <option value="chatbot">Chatbot</option>
          <option value="fonctionnalité">Fonctionnalité</option>
        </select>
      </div>

      {/* Liste des questions */}
      <div className="flex flex-col gap-4">
        {loading ? (
          <p className="text-center text-gray-500">Chargement...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : filteredQuestions.length === 0 ? (
          <p className="text-gray-500 text-center">Aucune question trouvée.</p>
        ) : (
          filteredQuestions.map((q, index) => (
            <QuestionResponseBar
              key={q.id}
              id={q.id}
              question={q.question}
              index={index}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default QuestionsList;
