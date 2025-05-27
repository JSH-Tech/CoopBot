export default function SearchField({ value, onChange, onSearch }) {
  return (
    <div className="w-full max-w-md flex items-center border border-gray-300 rounded-full bg-white overflow-hidden">
      {/* Champ texte centré */}
      <input
        type="text"
        placeholder="Rechercher"
        value={value}
        onChange={onChange}
        className="flex-1 text-center bg-transparent outline-none text-base px-4 py-3"
      />

      {/* Icône recherche */}
      <button
        onClick={onSearch}
        className="h-full px-5 bg-white border-l border-gray-300 flex items-center justify-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18.5a7.5 7.5 0 006.15-3.85z"
          />
        </svg>
      </button>
    </div>
  );
}
