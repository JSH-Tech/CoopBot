import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();

  // Supprimer le cookie avec les mêmes options que lors de sa création
  cookieStore.delete("moderator_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return NextResponse.json({
    message: "Déconnexion réussie",
  });
}
