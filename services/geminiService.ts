
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getSustainabilityTip = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Give me one short, creative sustainability tip for students. Keep it under 20 words.",
    });
    return response.text || "Carry a reusable water bottle everywhere!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Switch to digital notes to save paper!";
  }
};

export const chatWithAssistant = async (message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: "You are the E.A.R.T.H. project assistant. You help students and teachers with sustainability questions and Erasmus+ project info. Be encouraging, eco-friendly, and concise.",
      }
    });
    return response.text || "I'm here to help you save the planet!";
  } catch (error) {
    return "I am currently taking a small 'green break'. Try again soon!";
  }
};
