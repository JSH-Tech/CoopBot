"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import LaCiteLogo from "@/components/LaCiteLogo";

export default function DetailsQuestionPage() {
  const { id } = useParams();

  const [questionData, setQuestionData] = useState(null);
  const [editedQuestion, setEditedQuestion] = useState("");
  const [editedAnswer, setEditedAnswer] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanged, setHasChanged] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Charger les données
  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await fetch(`/api/FAQ/${id}`); 
        if (!res.ok) throw new Error("Question non trouvée");
        const data = await res.json();
        setQuestionData(data);
        setEditedQuestion(data.question);
        setEditedAnswer(data.answer);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement de la question.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchQuestion();
  }, [id]);

  const handleEdit = () => setIsEditing(true);

  const handleCancel = () => {
    setEditedQuestion(questionData.question);
    setEditedAnswer(questionData.answer);
    setIsEditing(false);
    setHasChanged(false);
  };

  const handleChange = () => {
    setHasChanged(
      editedQuestion !== questionData.question || editedAnswer !== questionData.answer
    );
  };

  const handleSave = async () => {
    try {
      const res = await fetch(`/api/FAQ/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: editedQuestion,
          answer: editedAnswer,
        }),
      });

      if (!res.ok) throw new Error("Erreur lors de la mise à jour.");
      const updated = await res.json();
      setQuestionData(updated);
      setIsEditing(false);
      setHasChanged(false);
    } catch (err) {
      console.error(err);
      alert("Échec de la mise à jour.");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Supprimer cette question ?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/FAQ/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erreur suppression");

      alert("Question supprimée !");
      window.location.href = "/questions-list";
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression.");
    }
  };

  return (
    <div className="min-h-screen p-8 flex flex-col items-center space-y-6 bg-white">
      <div className="self-start">
        <LaCiteLogo />
      </div>

      <Link href="/questions-list" className="text-blue-600 self-start">
        ← Retour à la liste
      </Link>

      <h1 className="text-2xl font-semibold">FAQ – Détails</h1>
      <h2 className="text-sm text-gray-500 break-all">Questtion : {id}</h2>

      <div className="w-full max-w-md bg-gray-50 shadow p-6 rounded-lg text-left">
        {loading ? (
          <p>Chargement...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <>
            <label className="text-sm font-medium text-gray-700">Question :</label>
            {isEditing ? (
              <textarea
                className="w-full p-2 mb-4 border rounded"
                value={editedQuestion}
                onChange={(e) => {
                  setEditedQuestion(e.target.value);
                  handleChange();
                }}
              />
            ) : (
              <p className="mb-4">{questionData.question}</p>
            )}

            <label className="text-sm font-medium text-gray-700">Réponse :</label>
            {isEditing ? (
              <textarea
                className="w-full p-2 mb-4 border rounded"
                value={editedAnswer}
                onChange={(e) => {
                  setEditedAnswer(e.target.value);
                  handleChange();
                }}
              />
            ) : (
              <p>{questionData.answer}</p>
            )}
          </>
        )}
      </div>

      {!error && !loading && (
        <div className="flex gap-4">
          {isEditing ? (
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
          ) : (
            <>
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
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
      )}
    </div>
  );
}
