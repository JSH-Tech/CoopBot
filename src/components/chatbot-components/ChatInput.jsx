export default function ChatInput({ value, onChange, onSend, disabled = false }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !disabled) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="w-full h-16 border border-gray-300 rounded px-3 py-1.5 flex items-center justify-between bg-white">
      {/* Champ de texte */}
      <div className="flex items-center bg-white border border-gray-300 rounded-full px-5 py-1.5 mr-2 h-10 max-w-[350px] w-full">
        <input
          type="text"
          placeholder={disabled ? "En cours de traitement..." : "Écris ta question"}
          value={value}
          onChange={onChange}
          onKeyPress={handleKeyPress}
          disabled={disabled}
          className="flex-1 bg-transparent outline-none text-base disabled:opacity-50"
        />
      </div>

      {/* Bouton vert rond */}
      <button
        onClick={onSend}
        disabled={disabled || !value.trim()}
        className="w-15 h-10 bg-green-700 text-white rounded-full flex items-center justify-center text-lg hover:bg-green-800 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-green-700"
      >
        →
      </button>
    </div>
  );
}
