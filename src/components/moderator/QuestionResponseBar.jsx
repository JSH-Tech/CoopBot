import Link from "next/link";

export default function QuestionResponseBar({ question, index }) {
  return (
    <div className="flex items-center justify-center w-full max-w-5xl h-12 border border-gray-300 rounded-2xl overflow-hidden bg-white">
      {/* Zone affichage de la question */}
      <div className="flex items-center px-4 flex-grow">
        <span className="text-lg text-black">{question}</span>
      </div>

      {/* Lien vers les details*/}
      <Link
        href={`/questions-list/${index}`}
        className="flex items-center h-full px-4 bg-green-600 text-white rounded-2xl hover:bg-green-700 transition"
      >
        Details
      </Link>
    </div>
  );
}
