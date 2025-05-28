import Link from "next/link";

export default function QuestionResponseBar({ question, id, category }) {
  return (
    <div className="flex flex-col sm:flex-row w-full border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow transition-shadow">
      {/* Zone affichage de la question */}
      <div className="flex flex-col px-5 py-4 flex-grow">
        <span className="text-lg font-medium text-gray-800">{question}</span>
        {category && (
          <div className="flex items-center mt-1">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
              {category}
            </span>
          </div>
        )}
      </div>

      {/* Zone d'actions */}
      <div className="flex sm:border-l border-gray-300">
        {/* Lien vers détails */}
        <Link
          href={`/questions-list/${id}`}
          className="flex items-center justify-center px-6 py-3 bg-green-600 text-white hover:bg-green-700 transition-colors h-full"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          <span>Détails</span>
        </Link>
      </div>
    </div>
  );
}
