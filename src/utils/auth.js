import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";

// Définition de la clé secrète JWT
const JWT_SECRET =
  process.env.JWT_SECRET || "une-cle-secrete-tres-tres-longue-pour-la-securite";

// Fonction pour récupérer l'utilisateur authentifié à partir du token
export function getAuthUser() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get("moderator_token")?.value;

    if (!token) {
      return null;
    }

    // Vérifier le token et récupérer les informations de l'utilisateur
    const userData = verify(token, JWT_SECRET);
    return userData;
  } catch (error) {
    console.error("Error verifying token:", error);
    return null;
  }
}

// Fonction pour vérifier si l'utilisateur est authentifié
export function isAuthenticated() {
  return getAuthUser() !== null;
}
