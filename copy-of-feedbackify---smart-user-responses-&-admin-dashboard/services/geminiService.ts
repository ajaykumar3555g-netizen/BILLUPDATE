
import { GoogleGenAI } from "@google/genai";
import { UserResponse } from "../types";

export const analyzeResponses = async (responses: UserResponse[]) => {
  if (responses.length === 0) return "No responses to analyze yet.";

  try {
    // Correct initialization using named parameter and process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'gemini-3-flash-preview';

    // Updated prompt to use valid UserResponse properties and reflect the bill update context
    const prompt = `
      You are an expert customer data analyst for a billing department. 
      Analyze the following user bill update requests and provide a concise summary including:
      1. Distribution of request categories.
      2. Observations about the request volume and customer data patterns.
      3. Actionable recommendations for the administrative team to improve verification efficiency.
      
      Requests Data:
      ${JSON.stringify(responses.map(r => ({ name: r.name, category: r.category, consumerNumber: r.consumerNumber })))}
    `;

    // Calling generateContent with the model and prompt
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      },
    });

    // Directly access the .text property from the response
    return result.text || "Could not generate analysis.";
  } catch (error) {
    console.error("Analysis Error:", error);
    return "Error analyzing responses. Please ensure the API environment is configured correctly.";
  }
};
