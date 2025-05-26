import React, { useState } from "react";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Formulaire = () => {
  const [nom, setNom] = useState("");
  const [session, setSession] = useState("");
  const [programme, setProgramme] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Vérifie les champs obligatoires
    const newErrors = {};
    if (!nom.trim()) newErrors.nom = "Ce champ est obligatoire";
    if (!email.trim()) newErrors.email = "Ce champ est obligatoire";

    setErrors(newErrors);

    // Si erreurs, on ne continue pas
    if (Object.keys(newErrors).length > 0) return;

    // Enregistrement
    const userData = { nom, email, programme, session };
    localStorage.setItem("userInfo", JSON.stringify(userData));
    router.push("/chatbot");
  };

  const isDisabled = !nom.trim() || !email.trim();

  return (
    <div className="text-center p-5">
      <h2 className="text-2xl mb-3">Formulaire</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <input
            type="text"
            placeholder="Nom complet"
            className="w-full h-10 rounded-full border border-gray-400 pl-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            onFocus={(e) => (e.target.placeholder = "")}
            onBlur={(e) => (e.target.placeholder = "Nom complet")}
          />
          {errors.nom && <p className="text-red-500 text-sm">{errors.nom}</p>}
        </div>

        <div className="mb-2">
          <input
            type="text"
            placeholder="Session"
            className="w-full h-10 rounded-full border border-gray-400 pl-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            value={session}
            onChange={(e) => setSession(e.target.value)}
            onFocus={(e) => (e.target.placeholder = "")}
            onBlur={(e) => (e.target.placeholder = "Session")}
          />
        </div>

        <div className="mb-2">
          <input
            type="text"
            placeholder="Programme"
            className="w-full h-10 rounded-full border border-gray-400 pl-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            onFocus={(e) => (e.target.placeholder = "")}
            onBlur={(e) => (e.target.placeholder = "Programme")}
          />
        </div>

        <div className="mb-2">
          <input
            type="email"
            placeholder="Courriel"
            className="w-full h-10 rounded-full border border-gray-400 pl-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={(e) => (e.target.placeholder = "")}
            onBlur={(e) => (e.target.placeholder = "Courriel")}
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        <div className="flex justify-between items-center mt-2.5">
          <Link href="/chatbot" className="w-[45%]">
            <button
              className="w-full h-10 bg-[#BBB2B2] border-none text-white cursor-pointer rounded-full font-bold hover:bg-[#747272]"
            >
              Ignorer
            </button>
          </Link>

          <button
            type="submit"
            disabled={isDisabled}
            className={`w-[45%] h-10 font-bold rounded-full ml-1.5 ${isDisabled
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-[#268249] text-white hover:bg-[#1f6a3d] cursor-pointer"
              }`}
          >
            Envoyer
          </button>
        </div>


      </form>
    </div>
  );
};

export default Formulaire;
