"use client";
import React, { useState, useEffect, useRef } from "react";
import ChatBubbleUser from "@/components/chatbot-components/ChatBubbleUser";
import ChatBubbleBot from "@/components/chatbot-components/ChatBubbleBot";
import ChatInput from "@/components/chatbot-components/ChatInput";

const Chat = ({ userData }) => {
  // Initialisation des états et des références
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: `Bonjour ${
        userData?.name || ""
      }! Je suis là pour répondre à vos questions sur le programme COOP de La Cité. Comment puis-je vous aider ?`,
    },
  ]);

  // Fonction pour faire défiler jusqu'au bas des messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fonction pour enregistrer une interaction utilisateur-bot
  const saveInteraction = async (question, answer) => {
    try {
      const response = await fetch("/api/interactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: userData?.name,
          email: userData?.email,
          programme: userData?.programme,
          session: userData?.session,
          question: question,
          reponse: answer,
        }),
      });

      if (!response.ok) {
        const textResponse = await response.text();
        let errorData;

        try {
          errorData = textResponse ? JSON.parse(textResponse) : null;
        } catch {
          console.error(
            "Réponse non-JSON de l'API interactions:",
            textResponse
          );
        }

        console.error(
          "Erreur lors de l'enregistrement de l'interaction:",
          errorData?.error || `Erreur ${response.status}`
        );
      }
    } catch (error) {
      console.error("Erreur lors de l'enregistrement de l'interaction:", error);
    }
  };

  // Fonction pour gérer l'envoi d'une question
  const handleSend = async () => {
    if (question.trim()) {
      const trimmedQuestion = question.trim();
      const newMessages = [
        ...messages,
        { from: "user", text: trimmedQuestion },
      ];
      setMessages(newMessages);
      setIsLoading(true);
      setQuestion("");

      try {
        // Appeler l'API de chat qui communique avec RASA
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: trimmedQuestion,
            sender: userData?.email || "user",
          }),
        });

        let result;
        try {
          // Obtenir la réponse en tant que texte d'abord
          const responseText = await response.text();
          // Tenter de parser le texte en JSON
          result = responseText ? JSON.parse(responseText) : null;
        } catch (jsonError) {
          console.error("Réponse non-JSON du chatbot:", jsonError);
          throw new Error("Format de réponse invalide du chatbot");
        }

        if (!response.ok) {
          throw new Error(
            result?.error || "Erreur lors de la communication avec le chatbot"
          );
        }

        if (!result) {
          throw new Error("Aucune réponse reçue du chatbot");
        }

        if (result.error) {
          throw new Error(result.error);
        }

        const botResponse =
          result.answer ||
          "Je suis désolé, je n'ai pas trouvé de réponse appropriée à votre question.";

        // Vérifier si la réponse contient des contacts
        // Check if the response contains contact information
        if (botResponse.toLowerCase().includes("contact")) {
          const formattedResponse = `${botResponse}`;
          setMessages([
            ...newMessages,
            { from: "bot", text: formattedResponse },
          ]);
          await saveInteraction(trimmedQuestion, formattedResponse);
        } else {
          setMessages([...newMessages, { from: "bot", text: botResponse }]);
          await saveInteraction(trimmedQuestion, botResponse);
        }

        return;
      } catch (error) {
        console.error("Erreur lors de l'appel à l'API:", error);
        setMessages([
          ...newMessages,
          {
            from: "bot",
            text:
              error.message ||
              "Désolé, une erreur s'est produite. Veuillez réessayer.",
          },
        ]);
        await saveInteraction(
          trimmedQuestion,
          error.message || "Erreur lors de la communication avec le chatbot"
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Rendu de l'interface utilisateur du chat
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 space-y-2 p-2 overflow-y-auto">
        {messages.map((msg, index) =>
          msg.from === "bot" ? (
            <div key={index} className="flex w-full justify-start">
              <ChatBubbleBot message={msg.text} />
            </div>
          ) : (
            <div key={index} className="flex w-full justify-end">
              <ChatBubbleUser message={msg.text} />
            </div>
          )
        )}
        {isLoading && (
          <div className="flex w-full justify-start">
            <div className="bg-gray-100 p-3 rounded-lg max-w-xs">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <ChatInput
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onSend={handleSend}
        disabled={isLoading}
      />
    </div>
  );
};

export default Chat;
