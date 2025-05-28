"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import authService from "@/services/authService";

export default function MenuModerateur() {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Vérifier si l'utilisateur est authentifié
    const checkAuth = async () => {
      try {
        const authStatus = await authService.checkAuth();
        setIsAuthenticated(authStatus.authenticated);
      } catch (error) {
        console.error(
          "Erreur lors de la vérification de l'authentification:",
          error
        );
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
      router.push("/");
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    }
  };

  const links = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Interactions", href: "/interactions" },
    { label: "FAQ", href: "/questions-list" },
  ];

  return (
    <nav className="p-4 flex justify-between">
      <div className="flex gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-medium hover:cursor-pointer hover:opacity-50 transition-all duration-200 ${
              pathname === link.href
                ? "text-blue-600 font-semibold"
                : "text-gray-700"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {isAuthenticated && (
        <div className="flex gap-4">
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-red-600 hover:cursor-pointer hover:opacity-50 transition-all duration-200"
          >
            Déconnexion
          </button>
        </div>
      )}
    </nav>
  );
}
