"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MenuModerateur() {
  const pathname = usePathname();

  const links = [
    { label: "Accueil", href: "/" },
    { label: "Interactions", href: "/interactions" },
    { label: "FAQ", href: "/questions-list" },
    // { label: "Utilisateurs", href: "/utilisateurs" },
  ];

  return (
    <nav className="bg-gray-100 border-b border-gray-300 p-4 flex gap-6 ">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`text-sm font-medium hover:cursor-pointer hover:opacity-50 transition-all duration-200 ${
            pathname === link.href ? "text-blue-600 font-semibold" : "text-gray-700"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
