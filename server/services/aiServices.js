import { OpenAI } from "openai";

let openaiClient;

const getClient = () => {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    const error = new Error("OPENROUTER_API_KEY is not configured.");
    error.code = "AI_CONFIG_MISSING";
    throw error;
  }

  if (!openaiClient) {
    openaiClient = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey,
    });
  }
  return openaiClient;
};

const generateAIResponse = async (prompt) => {
  if (typeof prompt !== "string" || !prompt.trim()) {
    throw new TypeError("A non-empty AI prompt is required.");
  }

  try {
    const completion = await getClient().chat.completions.create({
      model: process.env.OPENROUTER_MODEL || "openrouter/free",
      messages: [{ role: "user", content: prompt }],
    });

    const content = completion?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) {
      throw new Error("The AI provider returned an empty response.");
    }
    return content.trim();
  } catch (error) {
    console.error("AI service error:", error?.message || error);
    throw error;
  }
};

export default generateAIResponse;
