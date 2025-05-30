"use client";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import LaCiteLogo from "@/components/LaCiteLogo";
import {
  showSuccess,
  showError,
  showConfirmation,
} from "@/utils/notifications";
import MenuModerateur from "@/components/menu/MenuModerateur";

export default function DetailsQuestionPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [questionData, setQuestionData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedQuestion, setEditedQuestion] = useState("");
  const [editedResponse, setEditedResponse] = useState("");
  const [editedCategory, setEditedCategory] = useState("");
  const [hasChanged, setHasChanged] = useState(false);

  useEffect(() => {
    const fetchQuestionDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/questions/${id}`);

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Question non trouvée");
          }
          throw new Error(
            "Erreur lors de la récupération des détails de la question"
          );
        }

        const data = await response.json();
        setQuestionData(data);
        setEditedQuestion(data.question);
        setEditedResponse(data.reponse);
        setEditedCategory(data.categorie);
      } catch (err) {
        console.error("Error fetching question details:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchQuestionDetails();
    }
  }, [id]);

  const handleEdit = () => setIsEditing(true);

  const handleCancel = () => {
    if (questionData) {
      setEditedQuestion(questionData.question);
      setEditedResponse(questionData.reponse);
      setEditedCategory(questionData.categorie);
    }
    setIsEditing(false);
    setHasChanged(false);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/questions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: editedQuestion,
          reponse: editedResponse,
          categorie: editedCategory,
          moderateur_id: questionData.moderateur_id,
          type_reponse: questionData.type_reponse || "standard", // Assurer que type_reponse est inclus
        }),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour de la question");
      }

      const updatedData = await response.json();
      setQuestionData(updatedData);
      setIsEditing(false);
      setHasChanged(false);

      // Afficher un message de confirmation
      showSuccess("Question mise à jour avec succès dans la base de données!");
    } catch (err) {
      console.error("Error updating question:", err);
      setError(err.message);
      showError("Erreur lors de la mise à jour de la question");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    showConfirmation(
      "Êtes-vous sûr de vouloir supprimer cette question ?",
      async () => {
        try {
          setLoading(true);
          const response = await fetch(`/api/questions/${id}`, {
            method: "DELETE",
          });

          if (!response.ok) {
            throw new Error("Erreur lors de la suppression de la question");
          }

          // Rediriger vers la liste des questions après suppression
          router.push("/questions-list");
        } catch (err) {
          console.error("Error deleting question:", err);
          setError(err.message);
        } finally {
          setLoading(false);
        }
      }
    );
  };

  const checkForChanges = () => {
    if (!questionData) return false;

    const hasQuestionChanged = editedQuestion !== questionData.question;
    const hasResponseChanged = editedResponse !== questionData.reponse;
    const hasCategoryChanged = editedCategory !== questionData.categorie;

    return hasQuestionChanged || hasResponseChanged || hasCategoryChanged;
  };

  useEffect(() => {
    setHasChanged(checkForChanges());
  }, [editedQuestion, editedResponse, editedCategory]);

  if (loading && !questionData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
        <p className="mt-4">Chargement des détails...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center p-8 space-y-6 bg-white">
        <Link href="/questions-list" className="self-start text-blue-600">
          ← Retour à la liste
        </Link>
        <div className="text-red-500 text-center p-8">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Barre de navigation */}
      <MenuModerateur />
      <div className="flex-1 flex flex-col items-center p-8 space-y-6 bg-white">
        {/* Lien retour */}
        <Link href="/questions-list" className="self-start text-blue-600">
          ← Retour à la liste
        </Link>

        <h2 className="text-2xl font-semibold">FAQ - Détails Question</h2>

        {questionData && (
          <div className="w-full max-w-lg">
            <div className="flex flex-col gap-4 bg-white border border-gray-300 rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-medium mb-4">Question</h3>
              {isEditing ? (
                <textarea
                  className="w-full p-3 rounded border mb-4  border-gray-300 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  value={editedQuestion}
                  onChange={(e) => setEditedQuestion(e.target.value)}
                  rows={3}
                />
              ) : (
                <div className="border border-gray-300 rounded-2xl p-4">
                  <p className="mb-4">{questionData.question}</p>
                </div>
              )}

              <h3 className="text-lg font-medium mb-4">Réponse</h3>
              {isEditing ? (
                <textarea
                  className="w-full p-3 rounded border mb-4  border-gray-300 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  value={editedResponse}
                  onChange={(e) => setEditedResponse(e.target.value)}
                  rows={5}
                />
              ) : (
                <div className="border border-gray-300 rounded-2xl p-4">
                  <p className="mb-4">{questionData.reponse}</p>
                </div>
              )}

              <h3 className="text-lg font-medium mb-4">Catégorie</h3>
              {isEditing ? (
                <input
                  type="text"
                  className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  value={editedCategory}
                  onChange={(e) => setEditedCategory(e.target.value)}
                />
              ) : (
                <div className="border border-gray-300 rounded-2xl p-4">
                  <p>{questionData.categorie}</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap justify-end items-center gap-4 mt-6">
              {isEditing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-700 text-white px-4 py-2 rounded-2xl hover:cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={!hasChanged || loading}
                    className="bg-green-600 text-white px-4 py-2 rounded-2xl disabled:opacity-50 flex items-center hover:cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full mr-2"></div>
                        Enregistrement...
                      </>
                    ) : (
                      "Enregistrer"
                    )}
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleDelete}
                    disabled={loading}
                    className="bg-red-500 text-white px-4 py-2 rounded-2xl disabled:opacity-50 hover:cursor-pointer"
                  >
                    Supprimer
                  </button>
                  <button
                    onClick={handleEdit}
                    disabled={loading}
                    className="bg-blue-500 text-white px-4 py-2 rounded-2xl disabled:opacity-50 hover:cursor-pointer"
                  >
                    Modifier
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
