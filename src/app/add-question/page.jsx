"use client";
import React from "react";
import AddQuestion from "./AddQuestion";
import Link from "next/link";
import LaCiteLogo from "@/components/LaCiteLogo";
import MenuModerateur from "@/components/menu/MenuModerateur";

const AddQuestionPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Barre de navigation */}
      <MenuModerateur />
      <div className="w-full bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <div className="flex items-center space-x-4">
            <LaCiteLogo />
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center items-center pt-8">
        <div className="w-full max-w-4xl px-4">
          <Link
            href="/questions-list"
            className="text-blue-600 mb-6 inline-block"
          >
            ← Retour à la liste
          </Link>
          <h1 className="text-2xl text-center font-semibold mb-6">
            Ajouter une question FAQ
          </h1>
          <AddQuestion />
        </div>
      </div>
    </div>
  );
};

export default AddQuestionPage;
