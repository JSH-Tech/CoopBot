"use client";
import React, { useState } from "react";
import Form from "@/components/chatbot-components/Form";

const Chatbot = () => {
  const [showChatBot, setShowChatBot] = useState(false);
  return (
    <div className="flex flex-col gap-2 rounded md:w-[25rem] md:h-[35rem]">
      <div className="flex-1">{showChatBot ? <Form /> : ""}</div>
      <div className="flex justify-end">
        {!showChatBot ? (
          <img
            src="/image/bot.jpg"
            alt="Bot Logo"
            className="w-14 h-14 rounded-full object-cover hover:cursor-pointer"
            onClick={() => setShowChatBot(!showChatBot)}
          />
        ) : (
          <img
            src="/image/cancel.png"
            alt="Cancel Logo"
            className="w-14 h-14 rounded-full object-cover hover:cursor-pointer"
            onClick={() => setShowChatBot(!showChatBot)}
          />
        )}
      </div>
    </div>
  );
};

export default Chatbot;
