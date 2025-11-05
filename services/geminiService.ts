
import { GoogleGenAI, Type } from '@google/genai';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this simulation, we'll proceed, but API calls will fail if no key is provided.
  console.warn("API_KEY environment variable not set for Gemini API.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getAIFeedbackForPublication = async (title: string, keywords: string[]): Promise<string[]> => {
  if (!API_KEY) {
    console.log("SIMULATING Gemini API call due to missing API_KEY");
    // Simulate latency
    await new Promise(res => setTimeout(res, 1500));
    return [
      `Simulated Feedback: The abstract for "${title}" could be more concise.`,
      "Simulated Feedback: Elaborate on the 'Results' section with more data visualizations.",
      "Simulated Feedback: The conclusion should better summarize the key contributions of your work."
    ];
  }

  try {
    const prompt = `You are an expert academic reviewer. Analyze a research paper with the title "${title}" and keywords "${keywords.join(', ')}". 
    Provide three distinct, short, and actionable feedback points focusing on improving the paper's structure, flow, and clarity.
    The tone should be constructive and professional.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            feedback: {
              type: Type.ARRAY,
              description: "An array of three feedback strings.",
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);

    if (result && Array.isArray(result.feedback)) {
      return result.feedback;
    }
    
    return ["Failed to parse AI feedback."];

  } catch (error) {
    console.error("Error fetching AI feedback from Gemini:", error);
    return ["An error occurred while generating AI feedback."];
  }
};
