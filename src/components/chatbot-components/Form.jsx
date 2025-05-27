import React from "react";
import Button from "@/components/Button";
import IconBotLogo from "@/components/chatbot-components/IconBotLogo";
import Chat from "@/components/chatbot-components/Chat";
import ChatHeader from "@/components/chatbot-components/ChatHeader";

const Formulaire = () => {
  const [showChat, setShowChat] = React.useState(false);

  const handleShowChat = () => {
    setShowChat(true);
  };

  // Nouvelle fonction pour gérer la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le comportement par défaut (rechargement de la page)
    setShowChat(true);
  };

  return (
    <div className="bg-white flex flex-col rounded border border-gray-300 md:w-[25rem] md:h-[30rem]">
      {/* Entête */}
      <ChatHeader />
      <div className="flex-1 overflow-y-auto">
        {showChat ? (
          <Chat />
        ) : (
          <div className="flex flex-col gap-3 p-2">
            {/* Logo */}
            <div className="flex justify-center items-center">
              <IconBotLogo />
            </div>
            <h2 className="text-2xl text-center">Formulaire</h2>
            <form
              className="p-4 flex flex-col items-center"
              onSubmit={handleSubmit}
            >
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
              <div className="flex w-full justify-between">
                <Button
                  className="bg-[#BBB2B2] border-none text-white cursor-pointer rounded-full w-[45%] h-10 font-bold mr-1.5 hover:bg-[#747272]"
                  color="default"
                  onClick={handleShowChat}
                  type="button"
                >
                  Ignorer
                </Button>

                <Button
                  className="bg-[#268249] border-none text-white cursor-pointer rounded-full w-[45%] h-10 font-bold ml-1.5 hover:bg-[#1f6a3d]"
                  color="success"
                  type="submit"
                  onClick={handleShowChat}
                >
                  Envoyer
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Formulaire;
