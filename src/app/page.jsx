import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-2">
      <Link href="/chat" className="bg-green-500 p-4 rounded-2xl">
        chat
      </Link>
      <Link href="/moderator" className="bg-green-500 p-4 rounded-2xl">
        moderator
      </Link>
    </div>
  );
}
