export default function ChatBubbleUser({ message }) {
  return (
    <div className="flex justify-end w-full max-w-xs my-4">
      <div className="flex items-center justify-between w-full border border-gray-300 rounded-2xl px-4 py-4 h-28">
        {/* Bulle de message */}
        <div className="px-19 py-4 border border-gray-300 rounded-full text-black text-lg">
          {message}
        </div>

        {/* Avatar utilisateur */}
        <div className="ml-4 -mt-8">
          <img
            src="/image/avatar.png"
            alt="Utilisateur"
            className="w-16 h-16"
          />
        </div>
      </div>
    </div>
  );
}
