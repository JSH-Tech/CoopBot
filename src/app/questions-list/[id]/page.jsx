"use client";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import LaCiteLogo from "@/components/LaCiteLogo";

export default function DetailsQuestionPage() {
  const { id } = useParams();
  const router = useRouter();

  const [faq, setFaq] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [edited, setEdited] = useState({ question: "", reponse: "" });
  const [hasChanged, setHasChanged] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/faq/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.error) setError(data.error);
        else {
          setFaq(data);
          setEdited({ question: data.question, reponse: data.reponse });
        }
      })
      .catch(() => setError("Erreur serveur"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEdited((prev) => ({ ...prev, [name]: value }));
    setHasChanged(true);
  };

  const handleSave = async () => {
    try {
      const res = await fetch(`/api/faq/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(edited),
      });

      if (res.ok) {
        setIsEditing(false);
        setHasChanged(false);
        const updated = await res.json();
        setFaq(updated);
        setEdited({ question: updated.question, reponse: updated.reponse });
      }
    } catch (err) {
      alert("Erreur lors de la sauvegarde.");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Confirmer la suppression ?")) return;
    try {
      await fetch(`/api/faq/${id}`, { method: "DELETE" });
      router.push("/questions-list");
    } catch {
      alert("Erreur lors de la suppression.");
    }
  };

  if (loading) return <p className="text-center">Chargement...</p>;
  if (error) return <p className="text-center text-red-500">❌ {error}</p>;

  return (
    <div className="min-h-screen flex flex-col items-center p-8 space-y-6 bg-white">
      <div className="self-start">
        <LaCiteLogo />
      </div>

      <Link href="/questions-list" className="self-start text-blue-600">
        ← Retour à la liste
      </Link>

      <h2 className="text-2xl font-semibold">FAQ - Détails de la question</h2>

      <div className="w-full max-w-xl p-6 rounded-lg shadow bg-gray-50 space-y-4">
        {isEditing ? (
          <>
            <textarea
              name="question"
              value={edited.question}
              onChange={handleChange}
              className="w-full p-2 border rounded resize-y"
            />
            <textarea
              name="reponse"
              value={edited.reponse}
              onChange={handleChange}
              className="w-full p-2 border rounded resize-y"
            />
          </>
        ) : (
          <>
            <p><strong>Question :</strong> {faq.question}</p>
            <p><strong>Réponse :</strong> {faq.reponse}</p>
          </>
        )}
      </div>

      <div className="flex gap-4 mt-4">
        {isEditing ? (
          <>
            <button
              onClick={() => {
                setIsEditing(false);
                setEdited({ question: faq.question, reponse: faq.reponse });
                setHasChanged(false);
              }}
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
              className="bg-red-600 text-white px-4 py-2 rounded hover:cursor-pointer hover:opacity-50"
            >
              Supprimer
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:cursor-pointer hover:opacity-50"
            >
              Modifier
            </button>
          </>
        )}
      </div>
    </div>
  );
}
