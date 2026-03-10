import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // uses ANTHROPIC_API_KEY env var

export async function POST(req: NextRequest) {
  const { items, profile } = await req.json();
  if (!items?.length) return NextResponse.json([]);

  const systemPrompt = `Eres un sistema de filtrado cultural inteligente.
El usuario tiene este perfil:
- Intereses: ${profile.interests.join(", ")}
- Géneros favoritos: ${profile.favoriteGenres?.join(", ") || "variado"}
- Temas a EVITAR: ${profile.avoid.join(", ")}
- Nivel intelectual: ${profile.level}

Dado un array JSON de ítems culturales, devolvé SOLO un JSON válido (sin markdown) con este formato exacto:
{"scores": [{"id": "...", "score": 0.0, "reason": "breve razón en español"}]}

score va de 0.0 (irrelevante o tema a evitar) a 1.0 (match perfecto con el perfil).
Sé específico en la razón. Máximo 12 palabras por razón.`;

  const itemsSummary = items.slice(0, 10).map((i: any) => ({
    id: String(i.id),
    title: i.title,
    description: i.description?.slice(0, 120),
    categories: i.categories || [],
    type: i.type,
  }));

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: JSON.stringify(itemsSummary) }],
    });

    const text = (message.content[0] as any).text || "{}";
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    const scoreMap: Record<string, any> = {};
    (parsed.scores || []).forEach((s: any) => { scoreMap[s.id] = s; });

    const scored = items.map((item: any) => ({
      ...item,
      aiScore: scoreMap[String(item.id)]?.score ?? 0.5,
      aiReason: scoreMap[String(item.id)]?.reason ?? "",
    })).sort((a: any, b: any) => b.aiScore - a.aiScore);

    return NextResponse.json(scored);
  } catch (e) {
    return NextResponse.json(items);
  }
}
