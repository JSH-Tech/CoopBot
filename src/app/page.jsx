import Dashboard from "@/components/dashboard/Dashboard";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center h-[100vh] justify-center gap-2 text-white">
      <h1 className="text-red-500 text-center text-4xl">⚠️ Liens de test pour se deplacer entre le chatbot et la page des moderateurs, ils seront retirer plutard 😁</h1>
      <Link href="/chatbot-form" className="bg-green-500 p-4 rounded-2xl">
        Lien de test pour aller a chat bot
      </Link>
      <Link href="/login-moderator" className="bg-green-500 p-4 rounded-2xl">
        Lien de test pour aller a moderateur
      </Link>
      <Dashboard />
    </div>
  );
}
