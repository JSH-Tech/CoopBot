"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import MenuModerateur from "@/components/menu/MenuModerateur";
import Link from "next/link";

export default function VerifyCodePage() {
  const router = useRouter();
  const [verificationCode, setVerificationCode] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(300); // 5 minutes en secondes

  useEffect(() => {
    // Récupérer le token depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");
    if (token) {
      setResetToken(token);
    } else {
      setError("Token manquant. Veuillez réessayer.");
    }

    // Initialiser le compte à rebours
    const timer = setInterval(() => {
      setCountdown((prevCountdown) => {
        if (prevCountdown <= 1) {
          clearInterval(timer);
          setError("Le code a expiré. Veuillez demander un nouveau code.");
          return 0;
        }
        return prevCountdown - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!verificationCode || verificationCode.length !== 6) {
      setError("Veuillez entrer un code à 6 chiffres");
      return;
    }

    if (countdown === 0) {
      setError("Le code a expiré. Veuillez demander un nouveau code.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/moderator/verify-reset-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resetToken: resetToken,
          code: verificationCode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Erreur lors de la vérification du code");
        setLoading(false);
        return;
      }

      // Rediriger vers la page de réinitialisation du mot de passe avec le nouveau token
      router.push(
        `/moderator/reset-password?token=${encodeURIComponent(data.token)}`
      );
    } catch (err) {
      setError("Une erreur s'est produite. Veuillez réessayer.");
      console.error("Erreur:", err);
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
            Vérification du code
          </h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
            <p className="text-gray-600 mb-4">
              Veuillez entrer le code à 6 chiffres envoyé à votre adresse email
            </p>

            <div className="text-center font-medium text-lg mb-4">
              <span
                className={countdown < 60 ? "text-red-500" : "text-green-500"}
              >
                {`Temps restant ${formatTime(countdown)}`}
              </span>
            </div>

            <input
              type="text"
              placeholder="Code à 6 chiffres"
              className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500 text-center text-xl tracking-widest"
              value={verificationCode}
              onChange={(e) => {
                // Permettre uniquement les chiffres et limiter à 6 caractères
                const value = e.target.value.replace(/[^\d]/g, "").slice(0, 6);
                setVerificationCode(value);
              }}
              maxLength="6"
              required
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-green-500 text-white px-4 py-2 rounded-full hover:cursor-pointer"
                disabled={loading || countdown === 0}
              >
                {loading ? (
                  <>
                    <span className="inline-block animate-spin h-4 w-4 border-t-2 border-b-2 border-white rounded-full mr-2"></span>
                    Vérification...
                  </>
                ) : (
                  "Vérifier le code"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
