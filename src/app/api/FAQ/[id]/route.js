import { NextResponse } from 'next/server';

// Simule une "base de données"
let faqData = [
  { id: "1", question: "Quel est le but de ce projet ?", answer: "Créer une FAQ pour un chatbot." },
  { id: "2", question: "Comment fonctionne le chat ?", answer: "Il utilise les questions-réponses enregistrées." },
  { id: "3", question: "Puis-je modifier une réponse ?", answer: "Oui via l’interface d’administration." },
];

//  GET
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = request.nextUrl.pathname.split("/").pop(); 

  const question = faqData.find((item) => item.id === id);

  if (!question) {
    return NextResponse.json({ error: "Question non trouvée." }, { status: 404 });
  }

  return NextResponse.json(question);
}

//  PUT
export async function PUT(request) {
  const id = request.nextUrl.pathname.split("/").pop(); 
  const { question, answer } = await request.json();

  const index = faqData.findIndex((item) => item.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Question non trouvée." }, { status: 404 });
  }

  if (question) faqData[index].question = question;
  if (answer) faqData[index].answer = answer;

  return NextResponse.json(faqData[index]);
}

//  DELETE
export async function DELETE(request) {
  const id = request.nextUrl.pathname.split("/").pop(); 

  const index = faqData.findIndex((item) => item.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Question non trouvée." }, { status: 404 });
  }

  const deleted = faqData.splice(index, 1);
  return NextResponse.json(deleted[0]);
}
