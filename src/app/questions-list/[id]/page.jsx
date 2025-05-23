"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import LaCiteLogo from "@/components/LaCiteLogo"; // Import du logo

export default function DetailsQuestionPage() {
  const { id } = useParams();

  const [question, setQuestion] = useState("");
  const [editedQuestion, setEditedQuestion] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanged, setHasChanged] = useState(false);

  useEffect(() => {
    const questionsData = {
      1: "Quel est le but de ce projet ?",
      2: "Comment fonctionne le chat ?",
      3: "Comment ajouter une question ?",
      4: "Puis-je modifier une réponse ?",
    };

    if (id && questionsData[id]) {
      setQuestion(questionsData[id]);
      setEditedQuestion(questionsData[id]);
    } else {
      setQuestion("Question non trouvée.");
    }
  }, [id]);

  const handleEdit = () => setIsEditing(true);

  const handleCancel = () => {
    setEditedQuestion(question);
    setIsEditing(false);
    setHasChanged(false);
  };

  const handleSave = () => {
    setQuestion(editedQuestion);
    setIsEditing(false);
    setHasChanged(false);
  };

  const handleChange = (e) => {
    setEditedQuestion(e.target.value);
    setHasChanged(e.target.value !== question);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-8 space-y-6 bg-white">
      {/* Logo en haut à gauche */}
      <div className="self-start">
        <LaCiteLogo />
      </div>

      {/* Lien retour */}
      <Link href="/questions-list" className="self-start text-blue-600">
        ← Retour à la liste
      </Link>

      <h2 className="text-2xl font-semibold">FAQ - Détails Question</h2>
      <h3 className="text-lg font-medium"> Question {parseInt(id, 10) + 1}</h3>

      <div className="100 p-6 rounded-lg max-w-md text-center shadow w-full">
        {isEditing ? (
          <textarea
            className="w-full p-2 rounded border"
            value={editedQuestion}
            onChange={handleChange}
          />
        ) : (
          <p>{question}</p>
        )}
      </div>

      <div className="flex flex-wrap justify-center items-center gap-4 mt-6">
        {isEditing && (
          <>
            <button
              onClick={handleCancel}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Annuler
            </button>
            <button
              onClick={handleSave}
              disabled={!hasChanged}
              className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              Enregistrer
            </button>
          </>
        )}
        {!isEditing && (
          <>
            <button className="bg-red-600 text-white px-4 py-2 rounded">
              Supprimer
            </button>
            <button
              onClick={handleEdit}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Modifier
            </button>
          </>
        )}
      </div>
    </div>
  );
}
