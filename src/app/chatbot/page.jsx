"use client";
import React from "react";
import { useState } from "react";
import ChatBubbleUser from "@/components/chatbot-components/ChatBubbleUser";
import ChatBubbleBot from "@/components/chatbot-components/ChatBubbleBot";
import ChatInput from "@/components/chatbot-components/ChatInput";
import ChatHeader from "@/components/chatbot-components/ChatHeader";
import Contacts from "@/components/chatbot-components/Contacts";

const ChatBot = () => {
  const [question, setQuestion] = useState("");
  const [showContacts, setShowContacts] = useState(true);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Allo !" },
    { from: "user", text: "Allo !" },
  ]);

  const handleSend = () => {
    if (question.trim()) {
      setQuestion([...messages, { from: "user", text: question }]);
      setQuestion("");
    }
  };

  return (
    <div className="absolute right-1 bottom-1 w-full h-full flex flex-col rounded border-1 border-gray-300 md:w-[25rem] md:h-[35rem]">
      {/* Entête */}
      <ChatHeader />
      {/* Discussions */}
      <div className="flex-1 space-y-2 p-2">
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
        {showContacts && <ChatBubbleBot key={0} message={<Contacts />} />}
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
