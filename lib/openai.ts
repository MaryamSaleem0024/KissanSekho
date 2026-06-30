import { OpenAI } from "openai";

export const openAI = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_KEY,
});
