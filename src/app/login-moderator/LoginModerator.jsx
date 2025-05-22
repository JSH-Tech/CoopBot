"use client";
import { useState } from "react";
import Button from "@/components/Button";
import Link from "next/link";


export default function LoginModerator() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-white border border-gray-300 rounded-xl shadow p-10 w-full max-w-lg">
      <h2 className="text-xl font-semibold text-center mb-6">Connexion</h2>

      <form className="flex flex-col space-y-4">
        {/* Champ courriel */}
        <input
          type="email"
          placeholder="Courriel"
          className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
        />

        {/* Champ mot de passe */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Mot de passe"
            className="p-3 w-full rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-600"
          >
            {showPassword ? (
              // Icône œil
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              // Icône œil barré
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9.167-3.333-10-7
                     a9.977 9.977 0 011.592-3.412M6.63 6.63A9.954 9.954 0 0112 5c5 0 9.167
                     3.333 10 7a9.973 9.973 0 01-4.422 5.818M15 12a3 3 0 11-6 0
                     3 3 0 016 0zM3 3l18 18"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Bouton Connexion */}
        <div className="flex justify-end">

          {/* !!!A BUT DE TEST lien pour questions-list, il sera retirer apres  */}
          <Link href="/questions-list">
            <Button type="success">Connexion</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
