export default function ChatBubbleBot({ message }) {
  const renderMessage = () => {
    if (typeof message === "string") {
      // Convertir les sauts de ligne en éléments <br />
      return message.split("\n").map((line, index) => (
        <span key={index}>
          {line}
          {index < message.split("\n").length - 1 && <br />}
        </span>
      ));
    }
    return message;
  };

  return (
    <div className="flex justify-between gap-2 w-full border border-gray-300 rounded-2xl p-2 max-w-xs">
      {/* Avatar du bot */}
      <img
        src="/image/bot.jpg"
        alt="Chatbot"
        className="w-12 h-12 rounded-full object-cover"
      />

      {/* Bulle de message du bot */}
      <div className="flex justify-center items-center w-full p-2 rounded-lg bg-gray-50">
        <div className="text-md text-left">{renderMessage()}</div>
      </div>
    </div>
  );
}
