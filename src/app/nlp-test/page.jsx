import NLPDebugger from '../../components/NLPDebugger';

export default function NLPTestPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Test de l'intégration Natural.js
        </h1>
        <NLPDebugger />
        
        <div className="mt-12 max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Fonctionnalités Natural.js intégrées:
          </h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <div>
                <strong>TF-IDF (Term Frequency-Inverse Document Frequency):</strong>
                <p className="text-sm text-gray-600">Analyse statistique pour trouver les documents les plus pertinents</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <div>
                <strong>Porter Stemmer:</strong>
                <p className="text-sm text-gray-600">Réduit les mots à leur racine pour améliorer la correspondance</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <div>
                <strong>Word Tokenizer:</strong>
                <p className="text-sm text-gray-600">Divise le texte en mots individuels pour l'analyse</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <div>
                <strong>Jaro-Winkler Distance:</strong>
                <p className="text-sm text-gray-600">Mesure la similarité entre les chaînes de caractères</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <div>
                <strong>Levenshtein Distance:</strong>
                <p className="text-sm text-gray-600">Calcule le nombre de modifications nécessaires entre deux textes</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <div>
                <strong>Sentiment Analysis:</strong>
                <p className="text-sm text-gray-600">Analyse le sentiment positif, négatif ou neutre de la question</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <div>
                <strong>Score de confiance combiné:</strong>
                <p className="text-sm text-gray-600">Combine plusieurs méthodes pour une précision optimale</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
