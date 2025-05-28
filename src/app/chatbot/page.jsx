"use client";
import React, { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import ChatBubbleUser from "@/components/chatbot-components/ChatBubbleUser";
import ChatBubbleBot from "@/components/chatbot-components/ChatBubbleBot";
import ChatInput from "@/components/chatbot-components/ChatInput";
import ChatHeader from "@/components/chatbot-components/ChatHeader";
import Contacts from "@/components/chatbot-components/Contacts";

/**
 * Gère l'envoi d'une question par l'utilisateur au chatbot.
 *
 * - Ajoute la question de l'utilisateur à la liste des messages.
 * - Envoie la question au serveur Rasa via une requête HTTP POST.
 * - Ajoute la réponse du bot à la liste des messages.
 * - Affiche les contacts si la réponse du bot contient une adresse email spécifique.
 * - Enregistre l'interaction dans la base de données si les informations utilisateur sont disponibles.
 * - Gère l'état de chargement et les erreurs de connexion.
 *
 * @async
 * @function handleSend
 * @returns {Promise<void>}
 */
const ChatBot = () => {
  // État pour stocker l'ID du visiteur, la question de l'utilisateur, les messages et l'état de chargement
  const [visitorId, setVisitorId] = useState("");
  const [question, setQuestion] = useState("");
  const [showContacts, setShowContacts] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setMessages([
      {
        from: "bot",
        text: "Bonjour, je suis le chatbot du mode coopératif, disponible pour vous aider !",
      },
    ]);
  }, []);

  // Vérifie si l'utilisateur a déjà un ID de visiteur
  useEffect(() => {
    let id = localStorage.getItem("visitorId");
    if (!id) {
      id = `visitor_${Date.now()}`;
      localStorage.setItem("visitorId", id);
    }
    setVisitorId(id);
  }, []);
  // Référence pour faire défiler vers le bas
  useEffect(() => {
    if (bottomRef.current) {
      setTimeout(() => {
        bottomRef.current.scrollIntoView({ behavior: "smooth" });
      }, 0);
    }
  }, [messages, showContacts]); // Added showContacts to the dependency array

  const handleSend = async () => {
    if (question.trim()) {
      const newMessages = [...messages, { from: "user", text: question }];
      setMessages(newMessages);
      setQuestion("");
      // Début du chargement
      setIsLoading(true);
      try {
        const response = await fetch(
          "http://localhost:5005/webhooks/rest/webhook",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              sender: visitorId || "default_user",
              message: question,
            }),
          }
        );

        const data = await response.json();

        // Vérification de la réponse du serveur Rasa
        const botResponses = data.map((msg) => {
          if (msg.text?.includes("📧 emploi-coop@collegelacite.ca")) {
            return { from: "bot", component: <Contacts /> };
          }
          return { from: "bot", text: msg.text };
        });

        setMessages((prev) => [...prev, ...botResponses]);

        // Optionnel : afficher les contacts si l'une des réponses contient une clé spéciale
        // (par exemple, une adresse e-mail spécifique)
        if (
          botResponses.some((msg) =>
            msg.text?.includes("📧 emploi-coop@collegelacite.ca")
          )
        ) {
          setShowContacts(true);
        } else {
          setShowContacts(false);
        }

        // Enregistrer l'interaction dans la base de données
        const userInfo = localStorage.getItem("userInfo");

        if (userInfo) {
          const lastQuestion = question;
          await fetch("/api/interactions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...JSON.parse(userInfo),
              question: lastQuestion,
              reponse: botResponses.map((r) => r.text).join("\n"),
            }),
          });
          console.log("Enregistrement envoyé :", {
            ...JSON.parse(userInfo),
            question: lastQuestion,
            reponse: botResponses.map((r) => r.text).join("\n"),
          });
        }
        // Vider après enregistrement

        setQuestion("");
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: "Erreur lors de la connexion au serveur Rasa." },
        ]);
      } finally {
        // Fin du chargement
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="absolute right-1 bottom-1 w-full h-full flex flex-col rounded border-1 border-gray-300 md:w-[25rem] md:h-[35rem]">
      {/* Entête */}
      <ChatHeader />
      {/* Discussions */}
      <div className="flex-1 overflow-y-auto space-y-2 p-2">
        {/* Affichage des messages */}
        {messages.map((msg, index) =>
          msg.from === "bot" ? (
            <div key={index} className="flex w-full justify-start">
              <ChatBubbleBot key={index} message={msg.component || msg.text} />
            </div>
          ) : (
            <div key={index} className="flex w-full justify-end">
              <ChatBubbleUser key={index} message={msg.text} />
            </div>
          )
        )}

        {/* Indicateur de chargement */}
        {isLoading && (
          <div className="flex w-full justify-start px-4 text-sm italic text-blue-500 animate-pulse">
            Envoi...
          </div>
        )}
        {/* Affichage des contacts */}
        {showContacts && (
          <div className="flex w-full justify-start">
            <ChatBubbleBot message={<Contacts />} />
          </div>
        )}

        {/* Référence pour faire défiler vers le bas */}
        <div ref={bottomRef} />
      </div>
      {/* Champ de discussion */}
      <ChatInput
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onSend={handleSend}
      />
    </div>
  );
};

export default ChatBot;
