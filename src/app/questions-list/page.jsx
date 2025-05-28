"use client";
import React from "react";
import QuestionsList from "./QuestionsList";
import LaCiteLogo from "@/components/LaCiteLogo";
import MenuModerateur from "@/components/menu/MenuModerateur";

const QuestionsListPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Barre de navigation */}
      <MenuModerateur />
      <div className="w-full">
        <div className="mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <LaCiteLogo />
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
              <p className="text-gray-600 text-center">
                Consultez et gérez les questions de la FAQ
              </p>
            </div>
            <QuestionsList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionsListPage;
