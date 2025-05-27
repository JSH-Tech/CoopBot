"use client";
import React from "react";
import AddQuestion from "./AddQuestion";
import Link from "next/link";
import LaCiteLogo from "@/components/LaCiteLogo";
import { useRouter } from "next/navigation";

const AddQuestionPage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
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
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              Déconnexion
            </button>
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
