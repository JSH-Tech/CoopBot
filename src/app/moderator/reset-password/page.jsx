"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import MenuModerateur from "@/components/menu/MenuModerateur";
import Link from "next/link";


export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");

  useEffect(() => {
    // Récupérer le token depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get("token");
    if (urlToken) {
      setToken(urlToken);
    } else {
      setError(
        "Token manquant. Veuillez recommencer le processus de réinitialisation."
      );
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setError(
        "Token manquant. Veuillez recommencer le processus de réinitialisation."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/moderator/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Erreur lors de la réinitialisation du mot de passe"
        );
      }

      setSuccess(true);
      setTimeout(() => router.push("/"), 2000);
    } catch (err) {
      console.error("Error resetting password:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <MenuModerateur showLinks={false} />
      <Link href="/" className="p-4  text-blue-600">
        ← Annuler
      </Link>
      <div className="min-h-screen flex flex-col items-center p-8">
        <div className="mt-10 bg-white border border-gray-300 rounded-xl shadow p-10 w-full max-w-lg">
          <h2 className="text-xl font-semibold text-center mb-6">
            Réinitialiser le mot de passe
          </h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              Mot de passe réinitialisé avec succès! Vous allez être redirigé...
            </div>
          )}

          <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
            <input
              type="password"
              placeholder="Nouveau mot de passe"
              className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={success || loading}
            />
            <input
              type="password"
              placeholder="Confirmer le mot de passe"
              className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={success || loading}
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-green-500 text-white px-4 py-2 rounded-full hover:cursor-pointer"
                disabled={success || loading}
              >
                {loading ? (
                  <>
                    <span className="inline-block animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full mr-2"></span>
                    Traitement...
                  </>
                ) : (
                  "Réinitialiser"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
