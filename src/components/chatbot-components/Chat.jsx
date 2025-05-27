"use client";
import React, { useState, useEffect } from "react";
import ChatBubbleUser from "@/components/chatbot-components/ChatBubbleUser";
import ChatBubbleBot from "@/components/chatbot-components/ChatBubbleBot";
import ChatInput from "@/components/chatbot-components/ChatInput";
import Contacts from "@/components/chatbot-components/Contacts";

const Chat = () => {
  const [question, setQuestion] = useState("");
  const [showContacts, setShowContacts] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Bonjour ! Je suis là pour répondre à vos questions sur le programme COOP de La Cité. Comment puis-je vous aider ?",
    },
  ]);

  const handleSend = async () => {
    if (question.trim()) {
      // Ajouter la question de l'utilisateur aux messages
      const newMessages = [...messages, { from: "user", text: question }];
      setMessages(newMessages);
      setIsLoading(true);

      try {
        // Appeler l'API NLP pour obtenir une réponse
        const response = await fetch("/api/ask", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ question: question }),
        });
        if (response.ok) {
          const result = await response.json();

          // Ajouter la réponse du bot aux messages
          let botResponse =
            "Je suis désolé, je n'ai pas trouvé de réponse appropriée à votre question.";

          if (result.answer && result.confidence > 0.3) {
            botResponse = result.answer;

            // Ajouter des informations sur la confiance si elle est modérée
            if (result.confidence < 0.7) {
              botResponse +=
                "\n\n💡 Si cette réponse ne correspond pas à votre question, n'hésitez pas à reformuler.";
            }
          }

          setMessages([...newMessages, { from: "bot", text: botResponse }]);
        } else {
          setMessages([
            ...newMessages,
            {
              from: "bot",
              text: "Désolé, je rencontre des difficultés techniques. Veuillez réessayer plus tard.",
            },
          ]);
        }
      } catch (error) {
        console.error("Erreur lors de l'appel à l'API:", error);
        setMessages([
          ...newMessages,
          {
            from: "bot",
            text: "Désolé, une erreur s'est produite. Veuillez réessayer.",
          },
        ]);
      } finally {
        setIsLoading(false);
      }

      // Réinitialiser le champ de question
      setQuestion("");
    }
  };
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Discussions */}
      <div className="flex-1 space-y-2 p-2 overflow-y-auto">
        {messages.map((msg, index) =>
          msg.from === "bot" ? (
            <div key={index} className="flex w-full justify-start">
              <ChatBubbleBot key={index} message={msg.text} />
            </div>
          ) : (
            <div key={index} className="flex w-full justify-end">
              <ChatBubbleUser key={index} message={msg.text} />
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
        {showContacts && (
          <ChatBubbleBot key="contacts" message={<Contacts />} />
        )}
      </div>
      {/* Champ de discussion */}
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
