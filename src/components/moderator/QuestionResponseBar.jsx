import Link from "next/link";

export default function QuestionResponseBar({ question, id, category }) {
  return (
    <div className="flex flex-col sm:flex-row w-full border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow transition-shadow">
      {/* Zone affichage de la question */}
      <div className="flex flex-col px-4 sm:px-5 py-3 sm:py-4 flex-grow">
        <span className="text-base sm:text-lg font-medium text-gray-800 line-clamp-2 sm:line-clamp-none">
          {question}
        </span>
        {category && (
          <div className="flex items-center mt-1">
            <span className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
              {category}
            </span>
          </div>
        )}
      </div>

      {/* Zone d'actions */}
      <div className="flex border-t sm:border-t-0 sm:border-l border-gray-300">
        {/* Lien vers détails */}
        <Link
          href={`/questions-list/${id}`}
          className="flex items-center justify-center w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white hover:bg-green-700 transition-colors h-full"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2"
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
          <span className="text-sm sm:text-base">Détails</span>
        </Link>
      </div>
    </div>
  );
}
