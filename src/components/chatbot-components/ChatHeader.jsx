export default function ChatHeader() {
  return (
    <div className="flex w-full h-14 border bg-white border-gray-300 rounded overflow-hidden shadow">
      {/* Texte à gauche */}
      <div className="flex items-center px-4 text-xl font-medium flex-1">
        Chat Bot
      </div>

      {/* Zone verte avec image */}
      <div className="bg-green-700 w-14 h-full">
        <img
          src="/image/cite.png"
          alt="Icone Chatbot"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
