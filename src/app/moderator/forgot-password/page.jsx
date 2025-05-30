"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import MenuModerateur from "@/components/menu/MenuModerateur";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setError("Veuillez entrer une adresse email valide");
      return;
    }

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch("/api/moderator/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Erreur lors de la demande de réinitialisation"
        );
      }

      setMessage(
        "Si cet email est associé à un compte modérateur, vous recevrez un code de vérification pour réinitialiser votre mot de passe."
      );

      // Si un token est retourné, redirigez l'utilisateur vers la page de vérification du code
      if (data.resetToken) {
        // Passer le token en paramètre d'URL (encodé)
        router.push(
          `/moderator/verify-code?token=${encodeURIComponent(data.resetToken)}`
        );
      }
    } catch (err) {
      console.error("Error requesting password reset:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <MenuModerateur showLinks={false}/>
      <Link href="/" className="p-4  text-blue-600">
        ← Annuler
      </Link>

      <div className="min-h-screen flex flex-col items-center p-2">
        <div className="mt-10 bg-white border border-gray-300 rounded-xl shadow p-4 w-full max-w-lg">
          <h2 className="text-xl font-semibold text-center mb-6">
            Réinitialiser votre mot de passe
          </h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {message && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {message}
            </div>
          )}

          <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
            <p className="text-gray-600 mb-4">
              Entrez votre adresse email pour recevoir un code de vérification
            </p>

            <input
              type="email"
              placeholder="Courriel"
              className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-green-500 text-white px-4 py-2 rounded-full hover:cursor-pointer"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="inline-block animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full mr-2"></span>
                    Envoi en cours...
                  </>
                ) : (
                  "Envoyer le code"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
