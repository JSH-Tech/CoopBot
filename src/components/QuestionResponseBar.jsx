export default function QuestionResponseBar({ question, onDetailsClick }) {
    return (
      <div className="w-full max-w-2xl h-14 border border-gray-300 rounded-lg flex overflow-hidden bg-white">
        {/* Zone texte  */}
        <div className="flex items-center px-6 flex-grow">
          <span className="text-lg text-black">{question}</span>
        </div>
  
        {/* Bouton Details*/}
        <button
          onClick={onDetailsClick}
          className="h-full px-6 bg-green-700 text-white rounded-r-lg hover:bg-green-800 transition"
        >
          Details
        </button>
      </div>
    );
  }
  