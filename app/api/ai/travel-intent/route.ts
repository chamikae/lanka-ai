import { NextResponse } from "next/server";
import { z } from "zod";
import { getGroqClient, GROQ_MODEL } from "@/lib/ai/groq";

const schema = z.object({ message: z.string().min(3).max(1200) });

export async function POST(request: Request) {
  try {
    const { message } = schema.parse(await request.json());
    const groq = getGroqClient();
    const result = await groq.chat.completions.create({
      model: GROQ_MODEL,
      temperature: 0.2,
      max_completion_tokens: 700,
      messages: [
        { role: "system", content: `Extract Sri Lanka trip intent. Return JSON only: {"destinationHints":[],"interests":[],"pace":"balanced","budgetStyle":"mid-range","travellerType":"couple","durationDays":null,"summary":"..."}. Use only known interests culture,nature,food,wildlife,beaches,photography,adventure,wellness,history. Do not invent dates.` },
        { role: "user", content: message }
      ]
    });
    const content = result.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(content.replace(/^```json\s*/i, "").replace(/\s*```$/, ""));
    return NextResponse.json({ intent: parsed, meta: { provider: "groq", model: GROQ_MODEL } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Intent extraction failed." }, { status: 400 });
  }
}
