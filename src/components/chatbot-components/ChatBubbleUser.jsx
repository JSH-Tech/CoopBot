export default function ChatBubbleUser({ message }) {
  return (
    <div className="flex items-center justify-between gap-2 w-full border border-gray-300 rounded-2xl p-2 max-w-xs">
      {/* Bulle de message */}
      <div className="flex justify-center items-center w-full p-1 rounded-full">
        <div className="text-md text-center">{message}</div>
      </div>

      {/* Avatar utilisateur */}
      <img
        src="/image/avatar.png"
        alt="Utilisateur"
        className="w-12 h-12 rounded-full object-cover"
      />
    </div>
  );
}
