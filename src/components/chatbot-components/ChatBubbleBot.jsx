export default function ChatBubbleBot({ message }) {
  return (
      <div className="flex justify-between gap-2 w-full border border-gray-300 rounded-2xl p-2 max-w-xs">
        {/* Avatar du bot */}
          <img
            src="/image/bot.jpg"
            alt="Chatbot"
            className="w-12 h-12 rounded-full object-cover"
          />

        {/* Bulle de message du bot */}
        <div className="flex justify-center items-center w-full p-1 rounded-full">
          <div className="text-md text-center">{message}</div>
        </div>
      </div>
  );
}
