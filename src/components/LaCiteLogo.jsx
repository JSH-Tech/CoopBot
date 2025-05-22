import Link from "next/link";

export default function LaCiteLogo() {
  return (
    <Link href="/">
      <div className="rounded overflow-hidden">
        <img
          src="/image/Logocite.png"
          alt="Logo La Cité"
          className="w-32 h-auto"
        />
      </div>
    </Link>
  );
}