"use client";
import { useState, useEffect } from "react";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import authService from "@/services/authService";
import Link from "next/link";
import MenuModerateur from "../menu/MenuModerateur";

export default function LoginModerator() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const checkAuth = async () => {
      try {
        console.log("Vérification de l'authentification...");
        const authStatus = await authService.checkAuth();
        console.log("Statut d'authentification:", authStatus);

        if (authStatus.authenticated) {
          console.log(
            "Utilisateur authentifié, redirection vers /questions-list"
          );
          router.push("/questions-list");
        } else {
          console.log("Utilisateur non authentifié");
        }
      } catch (error) {
        console.error(
          "Erreur lors de la vérification d'authentification:",
          error
        );
      }
    };
    checkAuth();
  }, [router]);

  const validateForm = () => {
    if (!email.trim() || !password.trim()) {
      setError("Veuillez remplir tous les champs");
      return false;
    }
    if (!email.includes("@")) {
      setError("Veuillez entrer une adresse email valide");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/moderator/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          mot_de_passe: password,
        }),
      });

      // Si la réponse n'est pas OK, on gère l'erreur
      if (!response.ok) {
        const textResponse = await response.text();
        let errorMessage = "Erreur lors de la connexion";

        // Parser le texte en JSON
        if (textResponse && textResponse.trim()) {
          // Utiliser un bloc try sans bloc catch
          const maybeJson = (() => {
            try {
              return JSON.parse(textResponse);
            } catch {
              console.error("Réponse non-JSON reçue:", textResponse);
              return null;
            }
          })();

          // Si le parsing a réussi et qu'il y a un message d'erreur
          if (maybeJson && maybeJson.error) {
            errorMessage = maybeJson.error;
          }
        }

        throw new Error(errorMessage);
      }

      // Réponse OK, rediriger vers la liste des questions
      router.push("/questions-list");
    } catch (err) {
      console.error("Error logging in:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <MenuModerateur isLoginPage={true}/>
      <div className="flex justify-center items-center">
        <div className="bg-white rounded-xl p-5 w-full max-w-lg md:shadow">
          <h1 className="text-2xl text-center font-semibold mb-6 mt-4">FAQ</h1>

          <h2 className="text-xl font-semibold text-center mb-6">Connexion</h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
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
              <Button color="success" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="inline-block animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full mr-2"></span>
                    Connexion...
                  </>
                ) : (
                  "Connexion"
                )}
              </Button>
            </div>
          </form>
          <div className="p-4">
            <Link
              href="/moderator/forgot-password"
              className="text-blue-400 hover:text-blue-500 hover:cursor-pointer hover:underline"
            >
              Mot de passe oublié ?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
