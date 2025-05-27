"use client";
import React, { useState, useEffect } from "react";
import Button from "@/components/Button";
import IconBotLogo from "@/components/chatbot-components/IconBotLogo";
import Chat from "@/components/chatbot-components/Chat";
import ChatHeader from "@/components/chatbot-components/ChatHeader";
import { showError, showSuccess } from "@/utils/notifications";

const Formulaire = ({ isSessionActive }) => {
  const [showChat, setShowChat] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    session: "",
    programme: "",
    email: "",
  });

  useEffect(() => {
    // Si une session est active, récupérer les données utilisateur
    if (isSessionActive) {
      try {
        const userData = localStorage.getItem("chatbot_user_data");
        if (userData) {
          setFormData(JSON.parse(userData));
          setShowChat(true);
        }
      } catch (error) {
        console.error("Error loading user data:", error);
      }
    }
  }, [isSessionActive]);

  const handleShowChat = () => {
    // Si l'utilisateur ignore le formulaire, on stocke un ID temporaire
    const tempUserData = {
      id: `temp_${Date.now()}`,
      name: "Anonyme",
      email: "anonymous@temp.com",
      programme: "Non spécifié",
      session: "Non spécifiée",
    };
    localStorage.setItem("chatbot_user_data", JSON.stringify(tempUserData));

    // Créer une session temporaire
    const sessionData = {
      startTime: new Date().toISOString(),
      expiry: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      isTemporary: true,
    };
    localStorage.setItem("chatbot_session", JSON.stringify(sessionData));

    // Met à jour formData pour fournir les infos temporaires au Chat
    setFormData(tempUserData);
    setShowChat(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // If form is empty, treat as ignoring the form
    if (
      !formData.name &&
      !formData.session &&
      !formData.programme &&
      !formData.email
    ) {
      handleShowChat();
      return;
    }

    // Validation de l'email
    if (formData.email && !validateEmail(formData.email)) {
      showError("Veuillez fournir une adresse email valide");
      return;
    }

    try {
      // Créer ou mettre à jour l'utilisateur dans la base de données
      const response = await fetch("/api/utilisateurs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Obtenir le texte de la réponse
      const textResponse = await response.text();
      let userData;

      try {
        // Essayer de parser le texte en JSON
        userData = textResponse ? JSON.parse(textResponse) : null;
      } catch (jsonError) {
        console.error("Failed to parse response as JSON:", textResponse);
        throw new Error("Format de réponse invalide du serveur");
      }

      if (!response.ok) {
        throw new Error(
          userData?.error ||
            "Erreur lors de l'enregistrement des données utilisateur"
        );
      }

      if (!userData) {
        throw new Error("Aucune donnée utilisateur reçue du serveur");
      }

      // Met à jour formData avec l'id renvoyé pour que Chat récupère l'utilisateur
      setFormData((prev) => ({ ...prev, id: userData.id }));

      // Sauvegarder les données utilisateur dans le localStorage
      localStorage.setItem(
        "chatbot_user_data",
        JSON.stringify({
          ...formData,
          id: userData.id,
        })
      );

      // Créer une nouvelle session
      const sessionData = {
        startTime: new Date().toISOString(),
        expiry: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        isTemporary: false,
      };
      localStorage.setItem("chatbot_session", JSON.stringify(sessionData));

      setShowChat(true);
    } catch (error) {
      console.error("Error saving user data:", error);
      showError(
        "Une erreur est survenue lors de l'enregistrement de vos informations. Veuillez réessayer."
      );
    }
  };

  // Vérifie si tous les champs sont remplis et si l'email est valide pour activer le bouton Envoyer
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const isFormComplete =
    formData.name.trim() &&
    formData.session.trim() &&
    formData.programme.trim() &&
    formData.email.trim() &&
    validateEmail(formData.email);

  return (
    <div className="bg-white flex flex-col rounded border border-gray-300 md:w-[25rem] md:h-[30rem]">
      <ChatHeader />
      <div className="flex-1 overflow-y-auto">
        {showChat ? (
          <Chat userData={formData} />
        ) : (
          <div className="flex flex-col gap-3 p-2">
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
                name="name"
                placeholder="Nom complet"
                className="w-full h-10 rounded-full border border-gray-400 pl-2.5 mb-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                value={formData.name}
                onChange={handleChange}
                aria-label="Nom complet"
                required
              />
              <input
                type="text"
                name="session"
                placeholder="Session"
                className="w-full h-10 rounded-full border border-gray-400 pl-2.5 mb-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                value={formData.session}
                onChange={handleChange}
                aria-label="Session"
                required
              />
              <input
                type="text"
                name="programme"
                placeholder="Programme"
                className="w-full h-10 rounded-full border border-gray-400 pl-2.5 mb-2.5 text-center focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                value={formData.programme}
                onChange={handleChange}
                aria-label="Programme"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Courriel"
                className={`w-full h-10 rounded-full border ${
                  formData.email && !validateEmail(formData.email)
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-gray-400 focus:border-blue-400 focus:ring-blue-400"
                } pl-2.5 mb-2.5 text-center focus:outline-none focus:ring-1`}
                value={formData.email}
                onChange={handleChange}
              />
              {formData.email && !validateEmail(formData.email) && (
                <p className="text-red-500 text-xs mb-2">
                  Veuillez entrer une adresse email valide
                </p>
              )}
              <div className="flex w-full justify-between">
                <Button
                  className="bg-[#BBB2B2] border-none text-white cursor-pointer rounded-full w-[45%] h-10 font-bold mr-1.5 hover:bg-[#747272]"
                  color="default"
                  onClick={handleShowChat}
                  type="button"
                  aria-label="Ignorer le formulaire"
                >
                  Ignorer
                </Button>
                <Button
                  className="bg-[#268249] border-none text-white cursor-pointer rounded-full w-[45%] h-10 font-bold ml-1.5 hover:bg-[#1f6a3d] disabled:opacity-50 disabled:cursor-not-allowed"
                  color="success"
                  disabled={!isFormComplete}
                  type="submit"
                  aria-label="Envoyer le formulaire"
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
