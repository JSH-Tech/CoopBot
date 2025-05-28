"use client";
import React, { useEffect, useState } from "react";
import { BarChart3, Users, MessageSquare, Database } from "lucide-react";
import LaCiteLogo from "@/components/LaCiteLogo";
import MenuModerateur from "@/components/menu/MenuModerateur";

const StatCard = ({ icon: Icon, label, value, loading }) => (
  <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow border w-full">
    <div className="p-2 rounded-full bg-gray-100 text-gray-600">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      {loading ? (
        <div className="h-7 w-16 bg-gray-200 animate-pulse rounded"></div>
      ) : (
        <p className="text-xl font-bold">{value}</p>
      )}
    </div>
  </div>
);

const page = () => {
  const [stats, setStats] = useState({
    utilisateurs: 0,
    messages: 0,
    interactions: 0,
    faqs: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Récupérer les interactions
        const resInteractions = await fetch("/api/interactions");
        if (!resInteractions.ok)
          throw new Error("Erreur lors du chargement des interactions");
        const dataInteractions = await resInteractions.json();

        // 2. Récupérer les FAQs
        const resFaqs = await fetch("/api/faq");
        if (!resFaqs.ok) throw new Error("Erreur lors du chargement des FAQs");
        const dataFaqs = await resFaqs.json();

        // 3. Comptage des utilisateurs uniques (via email lié à l'utilisateur)
        const utilisateursUniques = new Set(
          dataInteractions.interactions
            .filter((i) => i.utilisateur?.email)
            .map((i) => i.utilisateur.email)
        ).size;

        // 4. Mise à jour des statistiques
        setStats({
          utilisateurs: utilisateursUniques,
          messages: dataInteractions.interactions.length,
          interactions: dataInteractions.interactions.length,
          faqs: dataFaqs.length,
        });
      } catch (error) {
        console.error("Erreur lors du chargement des stats :", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();

    // Rafraîchir les stats toutes les 5 minutes
    const interval = setInterval(fetchStats, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <MenuModerateur />
      <div className="p-4 space-y-6 text-black">
        <LaCiteLogo />
        <h2 className="text-2xl font-bold text-center">
          Tableau de bord modérateur
        </h2>
        <p className="text-gray-600 text-center">
          Consultez les statistiques de la FAQ
        </p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
            <strong className="font-bold">Erreur ! </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatCard
            icon={Users}
            label="Utilisateurs actifs"
            value={stats.utilisateurs}
            loading={loading}
          />
          <StatCard
            icon={MessageSquare}
            label="Messages reçus"
            value={stats.messages}
            loading={loading}
          />
          <StatCard
            icon={BarChart3}
            label="Interactions enregistrées"
            value={stats.interactions}
            loading={loading}
          />
          <StatCard
            icon={Database}
            label="FAQs enregistrées"
            value={stats.faqs}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
