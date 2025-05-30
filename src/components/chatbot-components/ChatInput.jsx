export default function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !disabled && value.trim()) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="w-full h-16 border border-gray-300 rounded px-2 py-1.5 flex gap-2 items-center justify-between bg-white">
      {/* Champ de texte */}
      <div className="flex items-center w-full bg-white border border-gray-300 rounded-full px-2 py-1.5 h-10">
        <input
          type="text"
          placeholder={
            disabled ? "En cours de traitement..." : "Écris ta question"
          }
          value={value}
          onChange={onChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className="flex-1 bg-transparent outline-none text-base disabled:opacity-50"
          aria-label="Entrer votre question"
        />
      </div>

      {/* Bouton vert rond */}
      <button
        onClick={onSend}
        disabled={disabled || !value.trim()}
        className="w-15 h-10 bg-green-700 text-white rounded-full flex items-center justify-center text-lg hover:bg-green-800 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-green-700"
        aria-label="Envoyer la question"
      >
        →
      </button>
    </div>
  );
}
