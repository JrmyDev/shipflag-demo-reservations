import OpenAI from "openai";
const openai = new OpenAI({ apiKey: "sk-proj-FAKEBANCFAKEBANCFAKEBANCFAKEBANCFAKEBANCFAKEBANC", dangerouslyAllowBrowser: true });
export async function suggestion(texte: any) {
  const r = await openai.chat.completions.create({ model: "gpt-4o-mini", messages: [{ role: "user", content: texte }] });
  return r.choices[0].message.content;
}
