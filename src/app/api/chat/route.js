import { NextResponse } from "next/server";

const RASA_URL = process.env.RASA_URL || "http://localhost:5005";

export async function POST(request) {
  let requestData = await request.json();

  const { message, sender = "user" } = requestData;

  if (!message) {
    return NextResponse.json({ error: "Message is requis" }, { status: 400 });
  }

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
    throw new Error(`RASA repond avec le status: ${rasaResponse.status}`);
  }

  let responses = await rasaResponse.json();

  const combinedResponse = responses
    .map((response) => response.text)
    .join("\n\n");

  return NextResponse.json({
    answer:
      combinedResponse || "Je suis désolé, je n'ai pas compris votre question.",
    confidence: 1.0,
  });
}
