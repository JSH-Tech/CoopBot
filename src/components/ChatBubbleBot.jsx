export default function ChatBubbleBot({ message }) {
  return (
    <div className="flex justify-start w-full max-w-xs my-4">
      <div className="flex items-center justify-between w-full border border-gray-300 rounded-2xl px-4 py-4 h-28">
        {/* Avatar du bot */}
        <div className="-mt-2 mr-4">
          <img
            src="/image/bot.jpg"
            alt="Chatbot"
            className="w-16 h-16 rounded-full object-cover"
          />
        </div>

        {/* Bulle de message du bot */}
        <div className="px-19 py-4 border border-gray-300 rounded-full text-black text-lg">
          {message}
        </div>
      </div>
    </div>
  );
}
