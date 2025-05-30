import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "cle_secret_par_defaut";

export function getAuthUser() {
  const cookieStore = cookies();
  const token = cookieStore.get("moderator_token")?.value;

  if (!token) {
    return null;
  }

  const userData = verify(token, JWT_SECRET);
  return userData;
}

export function isAuthenticated() {
  return getAuthUser() !== null;
}
