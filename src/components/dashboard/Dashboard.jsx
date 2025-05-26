"use client";
import React, { useEffect, useState } from "react";
import { BarChart3, Users, MessageSquare, Database } from "lucide-react";

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow border w-full">
    <div className="p-2 rounded-full bg-gray-100 text-gray-600">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    utilisateurs: 0,
    messages: 0,
    interactions: 0,
    faqs: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // 1. Récupérer les interactions
        const resInteractions = await fetch("/api/interactions");
        const dataInteractions = await resInteractions.json();

        // 2. Récupérer les FAQs
        const resFaqs = await fetch("/api/faq");
        const dataFaqs = await resFaqs.json();

        // 3. Comptage des utilisateurs uniques (via email lié à l'utilisateur)
        const utilisateursUniques = new Set(
          dataInteractions.map((i) => i.utilisateur?.email)
        ).size;

        // 4. Mise à jour des statistiques
        setStats({
          utilisateurs: utilisateursUniques,
          messages: dataInteractions.length,
          interactions: dataInteractions.length,
          faqs: dataFaqs.length,
        });
      } catch (error) {
        console.error("Erreur lors du chargement des stats :", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="p-4 space-y-6 text-black">
      <h2 className="text-2xl font-bold text-center">Tableau de bord modérateur</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard icon={Users} label="Utilisateurs actifs" value={stats.utilisateurs} />
        <StatCard icon={MessageSquare} label="Messages reçus" value={stats.messages} />
        <StatCard icon={BarChart3} label="Interactions enregistrées" value={stats.interactions} />
        <StatCard icon={Database} label="FAQs enregistrées" value={stats.faqs} />
      </div>
    </div>
  );
};

export default Dashboard;
