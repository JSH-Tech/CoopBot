import Link from "next/link";

export default function QuestionResponseBar({ id, question, index }) {
  return (
    <div className="flex items-center justify-between w-full px-4 py-2 border border-gray-300 rounded-2xl bg-white hover:shadow transition">
      <span className="text-base text-black font-medium truncate">
        {index + 1}. {question}
      </span>

      <Link
        href={`/details-question/${id}`}
        className="flex gap-2 items-center p-2 rounded-2xl border border-gray-300 bg-white hover:shadow-lg hover:border-green-500 transition"
      >
        <span className="text-sm font-medium text-green-700">Voir détails</span>
        <span className="flex justify-center items-center text-2xl h-[2rem] w-[2rem] rounded-full bg-green-600 text-white">
          →
        </span>
      </Link>
    </div>
  );
}
