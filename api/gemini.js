import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  const { prompt, geminiKey } = req.body;

  if (!prompt || !geminiKey) {
    return res.status(400).json({
      error: "prompt and geminiKey are required",
    });
  }

  const ai = new GoogleGenAI({
    apiKey: geminiKey,
  });

  const result = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return res.status(200).json({
    text: result.text,
  });
}