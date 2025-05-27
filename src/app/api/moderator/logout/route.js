import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
  try {
    // Supprimer le cookie de session
    const cookieStore = cookies();
    cookieStore.delete('moderator_token');
    
    return NextResponse.json({ message: 'Déconnexion réussie' });
  } catch (error) {
    console.error('Error logging out:', error);
    return NextResponse.json(
      { error: 'Une erreur est survenue lors de la déconnexion' },
      { status: 500 }
    );
  }
}
