"use client";
import React from "react";
import QuestionsList from "./QuestionsList";
import LaCiteLogo from "@/components/LaCiteLogo";
import { useRouter } from "next/navigation";

const QuestionsListPage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Barre de navigation */}
      <div className="w-full bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <LaCiteLogo />
          </div>
          <div>
            <button
              onClick={async () => {
                try {
                  const response = await fetch("/api/moderator/logout", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                  });
                  if (response.ok) router.push("/login-moderator");
                } catch (error) {
                  console.error("Error logging out:", error);
                }
              }}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm flex items-center"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col items-center">
          <div className="w-full max-w-4xl">
            <div className="mb-6">
              <h1 className="text-2xl text-center font-semibold mb-2">
                Gestion des questions FAQ
              </h1>
            </div>
            <QuestionsList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionsListPage;
