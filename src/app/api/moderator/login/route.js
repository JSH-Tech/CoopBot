import { PrismaClient } from '@/generated/prisma';
import { NextResponse } from 'next/server';
import { compare } from 'bcrypt';
import { cookies } from 'next/headers';
import { sign } from 'jsonwebtoken';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'une-cle-secrete-tres-tres-longue-pour-la-securite';

export async function POST(request) {
  try {
    const { email, mot_de_passe } = await request.json();

    if (!email || !mot_de_passe) {
      return NextResponse.json(
        { error: 'Email et mot de passe requis' },
        { status: 400 }
      );
    }

    // Trouver l'utilisateur par email
    const user = await prisma.utilisateur.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Email ou mot de passe incorrect' },
        { status: 401 }
      );
    }

    // Vérifier si l'utilisateur est un modérateur
    if (user.role !== 'moderateur') {
      return NextResponse.json(
        { error: 'Accès non autorisé' },
        { status: 403 }
      );
    }

    // Vérifier le mot de passe
    const passwordValid = await compare(mot_de_passe, user.mot_de_passe);

    if (!passwordValid) {
      return NextResponse.json(
        { error: 'Email ou mot de passe incorrect' },
        { status: 401 }
      );
    }

    // Mettre à jour la date de dernière connexion
    await prisma.utilisateur.update({
      where: { id: user.id },
      data: {
        date_derniere_connexion: new Date(),
      },
    });

    // Créer un token JWT
    const token = sign(
      { 
        id: user.id,
        email: user.email,
        nom: user.nom,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    // Stocker le token dans un cookie
    const cookieStore = cookies();
    cookieStore.set('moderator_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 8, // 8 heures
      path: '/',
    });

    // Retourner les infos de l'utilisateur sans le mot de passe
    const { mot_de_passe: _, ...userWithoutPassword } = user;
    
    return NextResponse.json({
      message: 'Connexion réussie',
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Error logging in:', error);
    return NextResponse.json(
      { error: 'Une erreur est survenue lors de la connexion' },
      { status: 500 }
    );
  }
}
