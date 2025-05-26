"use client";
import React, { useState } from "react";

const AddQuestion = () => {
  const [question, setQuestion] = useState("");
  const [reponse, setReponse] = useState("");
  const [categorie, setCategorie] = useState("");
  const [typeReponse, setTypeReponse] = useState("");
  const [feedback, setFeedback] = useState(null);
  const moderateurId = 1;

  const handleSubmit = async () => {
    if (!question.trim() || !reponse.trim() || !categorie || !typeReponse) {
      setFeedback({ type: "error", message: "Veuillez remplir tous les champs obligatoires." });
      return;
    }

    const payload = {
      question,
      reponse,
      categorie,
      type_reponse: typeReponse,
      moderateur_id: moderateurId,
    };

    try {
      const res = await fetch("/api/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setFeedback({ type: "success", message: "✅ Question enregistrée avec succès." });
        setQuestion("");
        setReponse("");
      } else {
        const err = await res.json();
        setFeedback({ type: "error", message: `❌ Erreur: ${err.error}` });
      }
    } catch (error) {
      console.error("Erreur enregistrement:", error);
      setFeedback({ type: "error", message: "❌ Une erreur est survenue lors de l’enregistrement." });
    }
  };

  return (
    <div>
      <h2 className="text-xl font-medium text-center mb-6">Enregistrer une question-réponse</h2>

      <div className="flex flex-col gap-4 mb-6 md:w-[30rem]">
        <textarea
          className="bg-white border border-gray-300 rounded-xl shadow p-2 h-24 w-full focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
          placeholder="Écris ta question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <textarea
          className="bg-white border border-gray-300 rounded-xl shadow p-2 h-32 w-full focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
          placeholder="Écris la réponse..."
          value={reponse}
          onChange={(e) => setReponse(e.target.value)}
        />

        <select
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
          className="border border-gray-300 rounded p-2 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
        >
          <option value="" disabled>Categorie de question</option>
          <option>Processus d’admission</option>
          <option>Trimestre de préparation</option>
          <option>Atelier de préparation</option>
          <option>Étudiant.e.s internationaux</option>
          <option>Frais COOP</option>
          <option>Recherche de placement COOP</option>
          <option>Pendant mon placement COOP</option>
          <option>Contacts</option>
        </select>

        <select
          value={typeReponse}
          onChange={(e) => setTypeReponse(e.target.value)}
          className="border border-gray-300 rounded p-2 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
        >
          <option value="" disabled>Type de reponse</option>
          <option value="standard">Standard</option>
          <option value="redirection">Redirection</option>
          <option value="incertaine">Incertaine</option>
        </select>

        {/* Message de feedback */}
        {feedback && (
          <div
            className={`rounded p-2 text-sm ${feedback.type === "success"
                ? "bg-green-100 text-green-800 border border-green-400"
                : "bg-red-100 text-red-800 border border-red-400"
              }`}
          >
            {feedback.message}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          className="bg-green-700 text-white py-1 px-4 rounded-full hover:opacity-90 hover:cursor-pointer"
        >
          Enregistrer
        </button>
      </div>

    </div>
  );
};

export default AddQuestion;
