"use client";
import { useState } from "react";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import LaCiteLogo from "@/components/LaCiteLogo";

export default function RegisterModerator() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !nom.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/moderator/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nom,
          email,
          mot_de_passe: password,
        }),
      });

      // Obtenir le texte de la réponse
      const textData = await response.text();
      let data;

      try {
        // Essayer de parser le texte en JSON
        data = textData ? JSON.parse(textData) : {};
      } catch (jsonError) {
        console.error("Failed to parse response as JSON:", textData);
        throw new Error("Format de réponse invalide du serveur");
      }

      if (!response.ok) {
        throw new Error(data.error || "Erreur lors de l'inscription");
      }

      setSuccess(true);

      // Rediriger vers la page de connexion après 2 secondes
      setTimeout(() => {
        router.push("/login-moderator");
      }, 2000);
    } catch (err) {
      console.error("Error registering:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-8">
      <div className="self-start">
        <LaCiteLogo />
      </div>

      <div className="mt-10 bg-white border border-gray-300 rounded-xl shadow p-10 w-full max-w-lg">
        <h2 className="text-xl font-semibold text-center mb-6">
          Créer un compte modérateur
        </h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            Compte créé avec succès! Vous allez être redirigé...
          </div>
        )}

        <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
          {/* Champ nom */}
          <input
            type="text"
            placeholder="Nom complet"
            className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />

          {/* Champ courriel */}
          <input
            type="email"
            placeholder="Courriel"
            className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Champ mot de passe */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              className="p-3 w-full rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-600"
            >
              {showPassword ? (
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

          {/* Champ confirmation mot de passe */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirmer le mot de passe"
              className="p-3 w-full rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* Bouton Inscription */}
          <div className="flex justify-end">
            <Button color="success" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="inline-block animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full mr-2"></span>
                  Création...
                </>
              ) : (
                "Créer le compte"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
