
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getESGAdvice = async (prompt: string, context?: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context: You are a Smart ESG Advisor based on GRI, TCFD, and ISSB standards. 
      Current assessment context: ${JSON.stringify(context || 'No specific context provided')}.
      User query: ${prompt}`,
      config: {
        systemInstruction: "You are a professional ESG advisor. Provide concise, data-driven advice. If asked about specific controls, reference global frameworks like GRI or ISSB. Be encouraging but rigorous about compliance.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini ESG Advice Error:", error);
    return "I'm sorry, I'm having trouble analyzing the ESG data right now. Please try again later.";
  }
};

export const analyzeDisclosure = async (fileName: string, controlTheme: string) => {
    // Simulated document analysis using Gemini
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `The user has uploaded a file named '${fileName}' to satisfy the ESG control theme: '${controlTheme}'. 
            Please simulate a quality check and provide a score (0-100) and a brief justification in JSON format.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER },
                        justification: { type: Type.STRING }
                    },
                    required: ["score", "justification"]
                }
            }
        });
        return JSON.parse(response.text || '{}');
    } catch (error) {
        return { score: 0, justification: "Analysis failed." };
    }
}
