"use client";
import React, { useState, useEffect } from "react";
import QuestionResponseBar from "@/components/moderator/QuestionResponseBar";
import Link from "next/link";

const QuestionsList = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("TOUTES");
  const [currentPage, setCurrentPage] = useState(1);
  const questionsPerPage = 5;

  // Récupérer les catégories uniques à partir des questions
  const categories = ["TOUTES", ...new Set(questions.map((q) => q.categorie))];

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/questions");

        if (!response.ok) {
          throw new Error("Erreur lors de la récupération des questions");
        }

        const textResponse = await response.text();
        let data;

        try {
          data = textResponse ? JSON.parse(textResponse) : [];
        } catch (parseError) {
          console.error(
            "Failed to parse response as JSON:",
            textResponse,
            parseError
          );
          throw new Error("Format de réponse invalide du serveur");
        }

        setQuestions(data);
      } catch (err) {
        console.error("Error fetching questions:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // Réinitialiser la page courante lors de la recherche ou du changement de catégorie
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeCategory]);

  // Filtrer les questions en fonction de la recherche et de la catégorie
  const filteredQuestions = questions.filter((question) => {
    const matchesSearch =
      searchTerm === "" ||
      question.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.categorie.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeCategory === "TOUTES" || question.categorie === activeCategory;

    return matchesSearch && matchesCategory;
  });

  // Calculer les questions pour la page courante
  const indexOfLastQuestion = currentPage * questionsPerPage;
  const indexOfFirstQuestion = indexOfLastQuestion - questionsPerPage;
  const currentQuestions = filteredQuestions.slice(
    indexOfFirstQuestion,
    indexOfLastQuestion
  );
  const totalPages = Math.ceil(filteredQuestions.length / questionsPerPage);

  return (
    <div className="text-gray-700 bg-white border border-gray-300 rounded-xl p-4 sm:p-6 w-full max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-6">
        <h2 className="text-xl font-medium">Liste des questions</h2>
        <Link
          href="/add-question"
          className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base w-full sm:w-auto justify-center sm:justify-start"
        >
          <span>Ajouter une question</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      </div>

      {/* Barre de recherche */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Rechercher une question..."
            className="w-full p-2 pl-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Filtres par catégorie */}
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm rounded-lg whitespace-nowrap ${
                activeCategory === category
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:cursor-pointer"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-8 sm:py-10">
          <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-t-2 border-b-2 border-green-600"></div>
        </div>
      ) : error ? (
        <div className="bg-red-100 text-red-700 p-3 sm:p-4 rounded-lg text-center text-sm sm:text-base">
          <p className="font-medium">{error}</p>
          <p className="mt-2">
            Veuillez réessayer plus tard ou contacter l'administrateur.
          </p>
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="bg-gray-50 rounded-lg p-4 sm:p-8 text-center">
          {questions.length === 0 ? (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 sm:h-12 sm:w-12 mx-auto text-gray-400 mb-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="text-gray-600 mb-2 text-sm sm:text-base">
                Aucune question n'a été ajoutée
              </p>
              <Link
                href="/add-question"
                className="text-green-600 hover:underline text-sm sm:text-base"
              >
                Ajouter votre première question
              </Link>
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 sm:h-12 sm:w-12 mx-auto text-gray-400 mb-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <p className="text-gray-600 text-sm sm:text-base">
                Aucun résultat trouvé pour cette recherche
              </p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-gray-500 mb-2">
            {filteredQuestions.length} question
            {filteredQuestions.length > 1 ? "s" : ""} trouvée
            {filteredQuestions.length > 1 ? "s" : ""}
          </p>
          <div className="flex flex-col gap-3 sm:gap-4">
            {currentQuestions.map((question) => (
              <QuestionResponseBar
                key={question.id}
                question={question.question}
                id={question.id}
                category={question.categorie}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-1 sm:gap-2 mt-6 flex-wrap">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-2 sm:px-3 py-1 text-sm rounded border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 hover:cursor-pointer"
              >
                ←
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`px-2 sm:px-3 py-1 rounded text-sm ${
                      currentPage === pageNumber
                        ? "bg-green-600 text-white"
                        : "border border-gray-300 hover:bg-gray-100 hover:cursor-pointer"
                    }`}
                  >
                    {pageNumber}
                  </button>
                )
              )}
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="px-2 sm:px-3 py-1 text-sm rounded border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 hover:cursor-pointer"
              >
                →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionsList;
