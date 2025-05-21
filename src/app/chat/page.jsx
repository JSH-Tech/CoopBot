"use client";

import { useState } from "react";
import Button from "@/components/Button";
import ChatHeader from "@/components/ChatHeader";
import ChatInput from "@/components/ChatInput";
import ChatBubbleUser from "@/components/ChatBubbleUser";
import ChatBubbleBot from "@/components/ChatBubbleBot";
import SearchField from "@/components/SearchField";
import IconBotLogo from "@/components/IconBotLogo";
import LaCiteLogo from "@/components/LaCiteLogo";

import QuestionResponseBar from "@/components/QuestionResponseBar";

export default function ChatTestPage() {
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [messages, setMessages] = useState([
    { from: "user", text: "Allo !" },
    { from: "bot", text: "Allo !" },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { from: "user", text: message }]);
      setMessage("");
    }
  };

  return (
    <div className="p-25 space-y-6 max-w-3xl mx-auto">
      {/* Logo */}
      <IconBotLogo />

      {/* Entête */}
      <ChatHeader />

      {/* Boutons */}
      <div className="flex flex-wrap gap-2">
        <Button type="success">Connexion</Button>
        <Button type="success">S'inscrire</Button>
        <Button type="default">Annuler</Button>
        <Button type="danger">Supprimer</Button>
        <Button type="success">Enregistrer</Button>
        <Button type="blue">Modifier</Button>
        <Button type="default">Ignorer</Button>
      </div>

      {/* Discussions */}
      <div className="space-y-2">
        {messages.map((msg, i) =>
          msg.from === "user" ? (
            <ChatBubbleUser key={i} message={msg.text} />
          ) : (
            <ChatBubbleBot key={i} message={msg.text} />
          ),
        )}
      </div>

      {/* Champ de discussion */}
      <ChatInput
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onSend={handleSend}
      />

      <QuestionResponseBar
        question="Question ?"
        onDetailsClick={() => console.log("Voir les détails")}
      />

      <div className="relative min-h-screen bg-white">
        <LaCiteLogo />
      </div>

      {/* Recherche */}
      <SearchField value={search} onChange={(e) => setSearch(e.target.value)} />
    </div>
  );
}
