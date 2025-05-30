"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import authService from "@/services/authService";
import LaCiteLogo from "../LaCiteLogo";

export default function MenuModerateur({ showLinks = true }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="p-4 w-full">
      <div className="flex justify-between items-center">
        <LaCiteLogo />

        {/* Burger Menu Icon - only visible on small screens */}
        {showLinks ? (
          <button
            className="md:hidden focus:outline-none shadow p-2 rounded hover:cursor-pointer"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 9h16.5m-16.5 6.75h16.5"
              />
            </svg>
          </button>
        ) : (
          ""
        )}

        {/* Desktop Navigation - hidden on small screens */}
        <nav className="hidden md:flex w-full p-4 items-center">
          <div className="flex gap-6">
            {showLinks
              ? links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-medium hover:cursor-pointer hover:opacity-50 px-2 py-1 rounded transition-all duration-200 ${
                      pathname === link.href
                        ? "text-blue-500 border border-blue-400"
                        : "text-gray-700 hover:underline"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))
              : ""}
          </div>

          {isAuthenticated && (
            <div className="ml-auto">
              <button
                onClick={handleLogout}
                className="font-medium text-red-500 hover:cursor-pointer hover:opacity-50 transition-all duration-200 hover:underline"
              >
                Déconnexion
              </button>
            </div>
          )}
        </nav>
      </div>

      {/* Mobile Navigation - Only shown when menu is open */}
      <div className={`md:hidden ${isMenuOpen ? "block" : "hidden"} mt-4`}>
        <nav className="flex flex-col p-4 absolute right-2 rounded-lg bg-white shadow w-fit">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium hover:cursor-pointer hover:opacity-50 px-2 py-1 rounded transition-all duration-200 ${
                  pathname === link.href
                    ? "text-blue-500 border border-blue-400"
                    : "text-gray-700 hover:underline"
                }`}
                onClick={() => setIsMenuOpen(false)} // Close menu when link is clicked
              >
                {link.label}
              </Link>
            ))}
          </div>

          {isAuthenticated && (
            <div className="mt-4">
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="font-medium text-red-500 hover:cursor-pointer hover:opacity-50 transition-all duration-200 hover:underline"
              >
                Déconnexion
              </button>
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}
