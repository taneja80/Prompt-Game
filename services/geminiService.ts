
import { GoogleGenAI } from "@google/genai";

// We can't use process.env here. The build tool will handle it.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd show a UI element for this.
  // For this self-contained example, we'll alert and throw.
  alert("API key is missing. Please ensure it is configured in your environment.");
  throw new Error("API key is missing");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getLLMResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error getting LLM response:", error);
    return "An error occurred while fetching the response. Please check the console for details.";
  }
};

export const evaluatePrompt = async (task: string, userPrompt: string): Promise<string> => {
    const evaluationMetaPrompt = `
You are an expert in prompt engineering. A user was given the following task:
TASK: "${task}"

They wrote this prompt to accomplish the task:
USER PROMPT: "${userPrompt}"

Please evaluate their prompt based on best practices like clarity, specificity, providing context, and defining constraints. 
Provide a short, constructive paragraph of feedback explaining your reasoning and what could be improved. Start the feedback with "Feedback:".
`;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: evaluationMetaPrompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error evaluating prompt:", error);
        return "An error occurred during evaluation.";
    }
};
