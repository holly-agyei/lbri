import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const getClient = () => {
  if (!apiKey) {
    throw new Error('Missing Gemini API key. Set VITE_GEMINI_API_KEY in .env.local.');
  }

  return new GoogleGenAI({ apiKey });
};

export const getGeminiResponse = async (history: { role: string, parts: { text: string }[] }[], message: string, profile?: any) => {
  const ai = getClient();
  const profileContext = profile ? `
The user's business profile:
- Business Name: ${profile.businessName}
- Founder: ${profile.founderName}
- Type: ${profile.businessType}
- Location: ${profile.location}
- Revenue: $${profile.revenue.toLocaleString()}
- Employees: ${profile.employees}
- Certifications: ${profile.certifications?.join(", ") || "None"}
- Integrations: ${profile.integrations ? Object.entries(profile.integrations).filter(([_, v]) => v).map(([k, _]) => k).join(", ") : "None"}
` : "";

  const chat = ai.models.generateContentStream({
    model: "gemini-3-flash-preview",
    contents: [...history, { role: "user", parts: [{ text: message }] }],
    config: {
      systemInstruction: `You are the LBRI AI Advisor, a helpful assistant for small businesses in Lafourche Parish seeking federal and state contracts. You provide expert advice on RFP matching, SAM.gov compliance, bid readiness, and regional consortium building. You are encouraging, professional, and data-driven. ${profileContext}`,
    },
  });

  return chat;
};

export const generateGrantImage = async (prompt: string, size: "1K" | "2K" | "4K" = "1K") => {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-image-preview',
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: size
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
