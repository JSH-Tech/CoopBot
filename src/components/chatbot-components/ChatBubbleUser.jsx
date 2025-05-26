export default function ChatBubbleUser({ message }) {
  return (
    <div className="flex justify-end w-full px-2">
      <div className="flex items-start gap-2 max-w-[80%] bg-blue-50 border border-gray-300 rounded-2xl p-3">
        {/* Message utilisateur */}
        <div className="text-md whitespace-pre-wrap break-words text-right">
          {typeof message === "string" ? message : <>{message}</>}
        </div>

        {/* Avatar utilisateur */}
        <img
          src="/image/avatar.png"
          alt="Utilisateur"
          className="w-10 h-10 rounded-full object-cover shrink-0"
        />
      </div>
    </div>
  );
}
