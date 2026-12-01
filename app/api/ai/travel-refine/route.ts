import { NextResponse } from "next/server";
import { z } from "zod";
import { getGroqClient, GROQ_MODEL } from "@/lib/ai/groq";
import { proposalSchema, snapshotSchema } from "@/lib/ai/refinement-schema";
import { destinations } from "@/lib/destinations";
import { validateRefinementOperations } from "@/lib/planner/refinement";
import type { PlannerConversationSnapshot, RefinementOperation } from "@/lib/planner/types";

const requestSchema = z.object({
  message: z.string().min(2).max(1200),
  snapshot: snapshotSchema
});

const systemPrompt = `You are the conversational trip refinement interpreter for LANKA.AI, a Sri Lanka travel planner.
Return ONLY valid JSON with this shape:
{"operations":[...],"summary":"...","unsupportedRequests":[],"clarificationQuestion":null}
Allowed operations:
- {"type":"exclude_destination","slug":"known-slug"}
- {"type":"restore_destination","slug":"known-slug"}
- {"type":"set_budget","value":"budget"|"mid-range"|"luxury"}
- {"type":"set_pace","value":"relaxed"|"slow"|"balanced"|"fast"}
- {"type":"add_interests","values":["beaches"|"culture"|"nature"|"food"|"wildlife"|"photography"|"adventure"|"wellness"|"history"]}
- {"type":"remove_interests","values":[...]}
- {"type":"set_destination_days","slug":"known-slug","days":1..30}
Known destinations: sigiriya, ella, yala-national-park, galle-fort, mirissa, kandy, nuwara-eliya, bentota.
Resolve natural destination names to those slugs. "Give Ella another day" means current Ella days + 1 using snapshot.destinationDays.
"Spend 5 days in Galle" means set galle-fort to 5 days.
Do not invent destinations or unsupported operation types. Preserve the user's intent.`;

export async function POST(request: Request) {
  try {
    const body = requestSchema.parse(await request.json());
    const groq = getGroqClient();
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      temperature: 0.1,
      max_completion_tokens: 1200,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: JSON.stringify({ message: body.message, snapshot: body.snapshot }) }
      ]
    });
    const content = completion.choices[0]?.message?.content;
    if (!content) throw new Error("The AI provider returned an empty response.");
    const cleaned = content.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const parsed = proposalSchema.parse(JSON.parse(cleaned));
    const proposal = validateRefinementOperations(
      parsed.operations as RefinementOperation[],
      body.snapshot as PlannerConversationSnapshot,
      destinations
    );
    return NextResponse.json({
      proposal: { ...proposal, summary: parsed.summary || proposal.summary },
      meta: { provider: "groq", model: GROQ_MODEL, deterministicPlannerUsed: false }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to process the refinement request.";
    const status = error instanceof z.ZodError ? 400 : 422;
    return NextResponse.json({ error: message }, { status });
  }
}
