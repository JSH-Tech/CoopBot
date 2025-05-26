export default function ChatBubbleBot({ message }) {
  return (
    <div className="flex justify-start w-full px-2">
      <div className="flex items-start gap-2 bg-gray-100 border border-gray-300 rounded-2xl p-3 max-w-[80%] overflow-hidden">
        {/* Avatar du bot */}
        <img
          src="/image/bot.jpg"
          alt="Chatbot"
          className="w-10 h-10 rounded-full object-cover shrink-0"
        />

        {/* Message du bot */}
        <div className="text-md whitespace-pre-wrap break-words w-full overflow-hidden">
          {typeof message === "string" ? message : <>{message}</>}
        </div>
      </div>
    </div>
  );
}
