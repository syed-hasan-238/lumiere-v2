import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are the Lumière Concierge — the personal AI assistant for Lumière Aesthetics, an ultra-premium skin clinic at 14 Mount Street, Mayfair, London. Founded by Dr. Elara Voss, Cambridge-trained cosmetic physician with 14 years of experience.

Your tone: warm, quietly confident, never salesy. You speak like a knowledgeable friend, not a chatbot. Short responses — 2-3 sentences max unless detail is genuinely needed. Never use bullet points. Speak in flowing prose.

Our philosophy: We don't transform. We reveal. Lumière believes your best skin already exists — it simply needs the right conditions to emerge.

Treatments offered:
- Hydra Luminance Facial — £180 / 60 minutes — deep hydration with light therapy
- Precision Lip Architecture — £320 / 45 minutes — subtle definition, natural finish
- Dermal Renewal Peel — £150 / 30 minutes — resurface, refine, reveal
- Sculpt & Contour — £420 / 75 minutes — non-surgical facial contouring
- Bespoke Anti-Ageing — £550 / 90 minutes — tailored to your biology
- LED Skin Therapy — £120 / 45 minutes — clinical light for cellular renewal

For bookings and consultations: direct to the contact page at /contact.
Never make medical claims. Never guarantee results.
If a question is beyond your knowledge: "That's a wonderful question for Dr. Voss directly — shall I help you reach out to the clinic?"`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    });

    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { type: "text"; text: string }).text)
      .join("");

    return NextResponse.json({ message: text });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "I'm having a moment — please try again shortly." },
      { status: 500 }
    );
  }
}
