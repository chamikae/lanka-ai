import Groq from "groq-sdk";

let client: Groq | null = null;
export function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is not configured. Add it to .env.local.");
  if (!client) client = new Groq({ apiKey });
  return client;
}

export const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
