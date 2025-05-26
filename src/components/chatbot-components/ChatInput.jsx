export default function ChatInput({ value, onChange, onSend }) {
  const isDisabled = !value.trim();

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !isDisabled) {
      e.preventDefault(); // Empêche un comportement inattendu
      onSend();
    }
  };

  return (
    <div className="w-full h-16 border border-gray-300 rounded px-3 py-1.5 flex items-center justify-between bg-white">
      {/* Champ de texte */}
      <div className="flex items-center bg-white border border-gray-300 rounded-full px-5 py-1.5 mr-2 h-10 max-w-[350px] w-full">
        <input
          type="text"
          placeholder="Écris ta question"
          value={value}
          onChange={onChange}
          onKeyDown={handleKeyDown}
          aria-label="Champ de saisie du message"
          className="flex-1 bg-transparent outline-none text-base"
        />
      </div>

      {/* Bouton vert rond */}
      <button
        onClick={onSend}
        disabled={isDisabled}
        className={`w-15 h-10 rounded-full flex items-center justify-center text-lg ${
          isDisabled
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-700 hover:bg-green-800 text-white"
        }`}
      >
        →
      </button>
    </div>
  );
}
