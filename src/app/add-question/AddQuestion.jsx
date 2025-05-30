"use client";
import React, { useState } from "react";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";

const AddQuestion = () => {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("generale");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!question.trim() || !answer.trim()) {
      setError("La question et la réponse sont requises");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Dans un environnement réel, vous devriez avoir un ID de modérateur stocké dans votre session
      // Pour cet exemple, on utilise l'ID 1
      const moderateurId = 1;

      const response = await fetch("/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question,
          reponse: answer,
          categorie: category,
          moderateur_id: moderateurId,
          type_reponse: "standard", // Valeur par défaut
        }),
      });

      if (!response.ok) {
        const textResponse = await response.text();
        let errorMessage = "Erreur lors de l'ajout de la question";

        if (textResponse) {
          try {
            const errorData = JSON.parse(textResponse);
            if (errorData.error) {
              errorMessage = errorData.error;
            }
          } catch (parseError) {
            console.error("Réponse non-JSON reçue:", textResponse, parseError);
          }
        }

        throw new Error(errorMessage);
      }

      // Rediriger vers la liste des questions après l'ajout
      router.push("/questions-list");
    } catch (err) {
      console.error("Error adding question:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center mb-8 text-gray-700">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 mb-6 md:w-[30rem]">
          {/* Champ pour la catégorie */}
          <div className="mb-2">
            <label
              htmlFor="category"
              className="block mb-2 text-sm font-medium"
            >
              Catégorie
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-white border border-gray-300 rounded-xl shadow p-2 w-full focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
            >
              <option value="GENERALE">GENERALE</option>
              <option value="ADMISSION">ADMISSION</option>
              <option value="COURS">COURS</option>
              <option value="CAMPUS">CAMPUS</option>
              <option value="SERVICES">SERVICES</option>
              <option value="COOP">COOP</option>
            </select>
          </div>

          {/*Champ pour saisir les questions */}
          <label
            htmlFor="question-area"
            className="block mb-2 text-sm font-medium"
          >
            Question
          </label>
          <textarea
            className="bg-white border border-gray-300 rounded-xl shadow p-3 h-32 w-full focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
            name="question-area"
            id="question-area"
            placeholder="Écrivez votre question ici..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          ></textarea>

          {/*Champ pour saisir les reponses */}
          <label
            htmlFor="answer-area"
            className="block mb-2 text-sm font-medium"
          >
            Réponse
          </label>
          <textarea
            className="bg-white border border-gray-300 rounded-xl shadow p-3 h-48 w-full focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
            name="answer-area"
            id="answer-area"
            placeholder="Écrivez votre réponse ici..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            required
          ></textarea>
        </div>
        <div className="flex justify-end">
          <Button color="success" type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="inline-block animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full mr-2"></span>
                Enregistrement...
              </>
            ) : (
              "Enregistrer"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddQuestion;
