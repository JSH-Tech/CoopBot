import React from "react";
import Button from "@/components/Button";
import Link from "next/link";

const Formulaire = () => {
  return (
    <div className="text-center p-5">
      <h2 className="text-2xl mb-3">Formulaire</h2>
      <form>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Nom complet"
          className="w-full h-10 rounded-full border border-gray-400 pl-2.5 mb-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          onFocus={(e) => (e.target.placeholder = "")}
          onBlur={(e) => (e.target.placeholder = "Nom complet")}
        />
        <input
          type="text"
          id="session"
          name="session"
          placeholder="Session"
          className="w-full h-10 rounded-full border border-gray-400 pl-2.5 mb-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          onFocus={(e) => (e.target.placeholder = "")}
          onBlur={(e) => (e.target.placeholder = "Session")}
        />
        <input
          type="text"
          id="programme"
          name="programme"
          placeholder="Programme"
          className="w-full h-10 rounded-full border border-gray-400 pl-2.5 mb-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          onFocus={(e) => (e.target.placeholder = "")}
          onBlur={(e) => (e.target.placeholder = "programme")}
        />
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Courriel"
          className="w-full h-10 rounded-full border border-gray-400 pl-2.5 mb-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          onFocus={(e) => (e.target.placeholder = "")}
          onBlur={(e) => (e.target.placeholder = "Courriel")}
        />
        <div className="flex justify-between items-center mt-2.5">
          {/* !!!A BUT DE TEST pour ignorer form, il sera retirer apres  */}
          <Link href="/chatbot">
            <Button
              className="bg-[#BBB2B2] border-none text-white cursor-pointer rounded-full w-[45%] h-10 font-bold mr-1.5 hover:bg-[#747272]"
              color="default"
            >
              Ignorer
            </Button>
          </Link>

          {/* !!!A BUT DE TEST pour valider form, il sera retirer apres  */}
          <Link href="/chatbot">
            <Button
              className="bg-[#268249] border-none text-white cursor-pointer rounded-full w-[45%] h-10 font-bold ml-1.5 hover:bg-[#1f6a3d]"
              color="success"
            >
              Envoyer
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Formulaire;
