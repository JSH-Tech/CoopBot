"use client";
import React from "react";
import InteractionTable from "@/components/moderator/InteractionTable";
import MenuModerateur from "@/components/menu/MenuModerateur";
import LaCiteLogo from "@/components/LaCiteLogo";

const InteractionsPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Barre de navigation */}
      <MenuModerateur />
      <div className="w-full">
        <div className="mx-auto px-4 py-4 flex items-center">
          <div className="flex items-center space-x-4">
            <LaCiteLogo />
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col items-center">
          <div className="w-full max-w-7xl">
            <div className="mb-6">
              <h1 className="text-2xl text-center font-semibold mb-2">
                Gestion des Interactions
              </h1>
              <p className="text-gray-600 text-center">
                Consultez et gérez les interactions des utilisateurs avec le
                chatbot
              </p>
            </div>
            <InteractionTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractionsPage;
