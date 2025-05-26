"use client";
import React, { useEffect, useState } from "react";

export default function InteractionTable() {
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [emailFilter, setEmailFilter] = useState("");

    // Fonction pour récupérer les interactions
  const fetchInteractions = async () => {
    try {
      let query = [];
      if (search) query.push(`q=${encodeURIComponent(search)}`);
      if (emailFilter) query.push(`email=${encodeURIComponent(emailFilter)}`);

      const res = await fetch(`/api/interactions/search?${query.join("&")}`);
      const data = await res.json();
      setInteractions(data);
    } catch (error) {
      console.error("Erreur lors du chargement des interactions", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInteractions();
  }, []);
  // Fonction pour supprimer une interaction
  const handleDelete = async (id) => {
    if (!confirm("Voulez-vous vraiment supprimer cette interaction ?")) return;

    try {
      const res = await fetch(`/api/interactions/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setInteractions(interactions.filter((i) => i.id !== id));
      } else {
        alert("Erreur lors de la suppression");
      }
    } catch (error) {
      console.error("Erreur de suppression:", error);
    }
  };
    // Fonction pour gérer la recherche
  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchInteractions();
  };

  if (loading) return <p className="text-center">Chargement...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Interactions enregistrées</h2>

      <form className="mb-4 flex gap-2 flex-wrap" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Recherche mot-clé"
          className="border rounded px-2 py-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="email"
          placeholder="Filtrer par email"
          className="border rounded px-2 py-1"
          value={emailFilter}
          onChange={(e) => setEmailFilter(e.target.value)}
          
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 hover:cursor-pointer"
            onClick={handleSearch}
        >
          Rechercher
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-2 py-1">Nom</th>
              <th className="border px-2 py-1">Email</th>
              <th className="border px-2 py-1">Programme</th>
              <th className="border px-2 py-1">Session</th>
              <th className="border px-2 py-1">Question</th>
              <th className="border px-2 py-1">Réponse</th>
              <th className="border px-2 py-1">Date</th>
              <th className="border px-2 py-1">Action</th>
            </tr>
          </thead>
          <tbody>
            {/* // Affichage des interactions */}
            {interactions.map((interaction) => (
              <tr key={interaction.id}>
                <td className="border px-2 py-1">{interaction.utilisateur?.nom || "-"}</td>
                <td className="border px-2 py-1">{interaction.utilisateur?.email || "-"}</td>
                <td className="border px-2 py-1">{interaction.utilisateur?.programme || "-"}</td>
                <td className="border px-2 py-1">{interaction.utilisateur?.session || "-"}</td>
                <td className="border px-2 py-1 max-w-xs break-words">{interaction.question_posee}</td>
                <td className="border px-2 py-1 whitespace-pre-line max-w-xs break-words">{interaction.reponse_envoyee}</td>
                <td className="border px-2 py-1">{new Date(interaction.heure_date).toLocaleString("fr-CA")}</td>
                <td className="border px-2 py-1 text-center">
                  <button
                    onClick={() => handleDelete(interaction.id)}
                    className="text-red-500 hover:underline"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
