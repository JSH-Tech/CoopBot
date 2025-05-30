"use client";
import React, { useState, useEffect } from "react";
import Form from "@/components/chatbot-components/Form";

const Chatbot = () => {
  const [showChatBot, setShowChatBot] = useState(false);
  const [isSessionActive, setIsSessionActive] = useState(false);

  useEffect(() => {
    // Vérifier si une session utilisateur est active
    const checkSession = () => {
      const sessionData = localStorage.getItem("chatbot_session");
      if (sessionData) {
        try {
          const { expiry } = JSON.parse(sessionData);
          if (expiry && new Date(expiry) > new Date()) {
            setIsSessionActive(true);
            return;
          }
        } catch (error) {
          console.error("Error parsing session data:", error);
        }
      }
      setIsSessionActive(false);
    };

    checkSession();
  }, []);

  const handleToggleChatBot = () => {
    setShowChatBot(!showChatBot);
    if (!isSessionActive) {
      // Créer une nouvelle session de 24h
      const sessionData = {
        startTime: new Date().toISOString(),
        expiry: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      };
      localStorage.setItem("chatbot_session", JSON.stringify(sessionData));
      setIsSessionActive(true);
    }
  };

  return (
    <div
      className={`flex flex-col gap-2 rounded ${!showChatBot ? "pointer-events-none" : ""}`}
    >
      <div
        className={`flex-1 w-[18rem] md:w-[25rem] ${
          showChatBot ? "block" : "hidden"
        }`}
      >
        {showChatBot && <Form isSessionActive={isSessionActive} />}
      </div>
      <div className="flex justify-end">
        <div className="pointer-events-auto">
          {!showChatBot ? (
            <img
              src="/image/bot.jpg"
              alt="Bot Logo"
              className="w-12 h-12 rounded-full object-cover hover:cursor-pointer hover:opacity-90 transition-opacity"
              onClick={handleToggleChatBot}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleToggleChatBot();
                }
              }}
            />
          ) : (
            <img
              src="/image/cancel.png"
              alt="Fermer"
              className="w-12 h-12 rounded-full object-cover hover:cursor-pointer hover:opacity-90 transition-opacity"
              onClick={handleToggleChatBot}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleToggleChatBot();
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
