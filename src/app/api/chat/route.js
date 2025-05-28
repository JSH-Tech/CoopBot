import { NextResponse } from "next/server";

const RASA_URL = process.env.RASA_URL || "http://localhost:5005";

export async function POST(request) {
  try {
    let requestData;
    try {
      requestData = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Format de requête invalide" },
        { status: 400 }
      );
    }

    const { message, sender = "user" } = requestData;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    } // Envoyer le message à RASA
    try {
      const rasaResponse = await fetch(`${RASA_URL}/webhooks/rest/webhook`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender,
          message,
        }),
      });

      if (!rasaResponse.ok) {
        throw new Error(`RASA responded with status: ${rasaResponse.status}`);
      }

      let responses;
      try {
        responses = await rasaResponse.json();
      } catch {
        throw new Error("Format de réponse invalide de RASA");
      }

      // RASA renvoie un tableau de réponses, on les combine
      const combinedResponse = responses
        .map((response) => response.text)
        .join("\n\n");

      return NextResponse.json({
        answer:
          combinedResponse ||
          "Je suis désolé, je n'ai pas compris votre question.",
        confidence: 1.0,
      });
    } catch (rasaError) {
      console.error("Error communicating with RASA:", rasaError);
      return NextResponse.json(
        {
          error: `Erreur de communication avec le chatbot: ${rasaError.message}.`,
        },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("Error in chat route:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors du traitement de votre message" },
      { status: 500 }
    );
  }
}
