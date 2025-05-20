export default function LoginMod() {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        {/* Logo La Cité */}
        <div className="absolute top-6 left-6 bg-green-700 text-white px-4 py-2 rounded shadow flex items-center space-x-2">
          <span className="font-semibold">La Cité</span>
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <div className="w-2 h-2 border-2 border-white rounded-full"></div>
        </div>
  
        {/* Titre principal */}
        <h1 className="text-2xl font-semibold mb-6">FAQ</h1>
  
        {/* Formulaire */}
        <div className="bg-white border rounded-xl shadow p-8 w-full max-w-md">
          <h2 className="text-xl font-semibold text-center mb-6">Connexion</h2>
  
          <form className="flex flex-col space-y-4">
            <input
              type="email"
              placeholder="Courriel"
              className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
            />
            <input
              type="password"
              placeholder="Mot de passe"
              className="p-3 rounded-full border border-gray-300 focus:outline-none focus:ring focus:ring-green-500"
            />
            <button
              type="submit"
              className="bg-green-700 text-white py-2 rounded-full hover:bg-green-800 transition"
            >
              Connexion
            </button>
          </form>
        </div>
      </div>
    );
  }
  