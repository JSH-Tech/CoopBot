"use client";
import React, { useState, useEffect } from "react";
import QuestionResponseBar from "@/components/moderator/QuestionResponseBar";
import Link from "next/link";

const QuestionsList = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const questionsPerPage = 6;

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const res = await fetch("/api/faq");
        const data = await res.json();
        setQuestions(data);
      } catch (err) {
        console.error("Erreur lors du chargement des FAQs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  // 🔍 Filtrage par mot-clé
  const filteredQuestions = questions.filter((q) =>
    q.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredQuestions.length / questionsPerPage);
  const startIndex = (currentPage - 1) * questionsPerPage;
  const currentQuestions = filteredQuestions.slice(startIndex, startIndex + questionsPerPage);

  // Reset pagination si le filtre change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <div className="bg-white border border-gray-300 rounded-xl shadow p-5 w-full max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <p className="text-2xl font-semibold">Liste des questions réponses</p>
        <Link
          href={"/add-question"}
          className="flex gap-2 items-center p-2 rounded-2xl border border-gray-300 bg-white hover:border-green-500 hover:shadow-lg transition"
        >
          <span>Ajouter</span>
          <span className="flex justify-center items-center text-2xl h-[2rem] w-[2rem] rounded-full bg-green-600 text-white">
            +
          </span>
        </Link>
      </div>

      {/*  Barre de recherche */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="🔍Rechercher une question..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md shadow focus:outline-none focus:ring-1 focus:ring-green-500"
        />
      </div>

      <div className="flex flex-col gap-4">
        {loading ? (
          <p className="text-center text-gray-500 italic">Chargement...</p>
        ) : currentQuestions.length === 0 ? (
          <p className="text-center text-gray-500 italic">Aucune question trouvée.</p>
        ) : (
          currentQuestions.map((faq) => (
            <QuestionResponseBar key={faq.id} question={faq.question} index={faq.id} />
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded bg-gray-200 text-sm hover:bg-gray-300 disabled:opacity-50"
          >
            ← Précédent
          </button>

          <span className="text-sm text-gray-600">
            Page {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded bg-gray-200 text-sm hover:bg-gray-300 disabled:opacity-50"
          >
            Suivant →
          </button>
        </div>
      )}
    </div>
  );
};

export default QuestionsList;
