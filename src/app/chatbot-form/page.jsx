"use client";

import ChatHeader from "@/components/chatbot-components/ChatHeader";
import IconBotLogo from "@/components/chatbot-components/IconBotLogo";
import Form from "@/components/chatbot-components/Form";


export default function ChatTestPage() {
  return (
    <div className="absolute right-1 bottom-1 w-full h-full flex flex-col rounded border-1 border-gray-300 md:w-[25rem] md:h-[35rem]">
      {/* Entête */}
      <ChatHeader />

      <h1 className="text-2xl text-center mt-4">Bienvenue !</h1>

      {/* Logo */}
      <div className="flex justify-center items-center mt-4">
        <IconBotLogo />
      </div>

      {/* Formulaire */}
      <Form />
    </div>
  );
}
