import { NextResponse } from 'next/server';

let faqData = [
  { id: "1", question: "Quel est le but de ce projet ?", answer: "Créer une FAQ pour un chatbot." },
  { id: "2", question: "Comment fonctionne le chat ?", answer: "Il utilise les questions-réponses enregistrées." },
  { id: "3", question: "Puis-je modifier une réponse ?", answer: "Oui via l’interface d’administration." },
];

export async function GET() {
  return NextResponse.json(faqData);
}

export async function POST(req) {
  const body = await req.json();
  const { question, answer } = body;

  if (!question || !answer) {
    return NextResponse.json({ error: 'Champs requis' }, { status: 400 });
  }

  const newEntry = {
    id: Date.now().toString(), // ID simple pour test
    question,
    answer,
  };

  faqData.push(newEntry);
  return NextResponse.json(newEntry, { status: 201 });
}
