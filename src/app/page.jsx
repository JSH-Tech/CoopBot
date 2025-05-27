import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center h-[100vh] justify-center gap-2 text-white">
      <Link
        href="/login-moderator"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Page moderateur
      </Link>
    </div>
  );
}
