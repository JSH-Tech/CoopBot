"use client";
import React, { useState } from "react";

const NLPDebugger = () => {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testNLP = async () => {
    if (!question.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Erreur:", error);
      setResult({ error: "Erreur de communication avec le serveur" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Testeur NLP - Natural.js Integration
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Question à tester:
          </label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Posez votre question ici..."
            onKeyPress={(e) => e.key === "Enter" && testNLP()}
          />
        </div>

        <button
          onClick={testNLP}
          disabled={loading || !question.trim()}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Analyse en cours..." : "Tester la question"}
        </button>
      </div>

      {result && (
        <div className="mt-8 space-y-6">
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h3 className="font-semibold text-green-800 mb-2">Réponse:</h3>
            <p className="text-green-700">{result.answer}</p>
          </div>

          {result.matchedQuestion && (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-2">
                Question correspondante:
              </h3>
              <p className="text-blue-700">{result.matchedQuestion}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <h3 className="font-semibold text-yellow-800 mb-2">Confiance:</h3>
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-2.5 mr-3">
                  <div
                    className="bg-yellow-600 h-2.5 rounded-full"
                    style={{ width: `${result.confidence * 100}%` }}
                  ></div>
                </div>
                <span className="text-yellow-700 font-medium">
                  {(result.confidence * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            {result.sentiment && (
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h3 className="font-semibold text-purple-800 mb-2">
                  Sentiment:
                </h3>
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-1 rounded text-sm font-medium ${
                      result.sentiment.sentiment === "positive"
                        ? "bg-green-100 text-green-800"
                        : result.sentiment.sentiment === "negative"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {result.sentiment.sentiment}
                  </span>
                  <span className="text-purple-700">
                    {result.sentiment.score.toFixed(3)}
                  </span>
                </div>
              </div>
            )}
          </div>

          {result.debug && (
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-3">
                Détails des méthodes NLP:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">TF-IDF</p>
                  <p className="text-lg font-bold text-gray-800">
                    {(result.debug.methods.tfidf * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Jaro-Winkler</p>
                  <p className="text-lg font-bold text-gray-800">
                    {(result.debug.methods.jaroWinkler * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Levenshtein</p>
                  <p className="text-lg font-bold text-gray-800">
                    {(result.debug.methods.levenshtein * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="mt-3 text-center">
                <p className="text-sm text-gray-600">Score combiné</p>
                <p className="text-xl font-bold text-gray-800">
                  {(result.debug.combinedScore * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NLPDebugger;
