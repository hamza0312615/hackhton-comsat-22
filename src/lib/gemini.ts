import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini API using environment variables
const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";

export const genAI = new GoogleGenerativeAI(apiKey);

export async function getGeminiResponse(prompt: string): Promise<string> {
    if (!apiKey) {
        return "The AI assistant is currently running in mock mode. Please configure the NEXT_PUBLIC_GEMINI_API_KEY environment variable to enable real AI responses. You can use our main search tool to find a doctor in the meantime.";
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // System instruction prepended to contextually bound the AI
        const systemPrompt = `You are a helpful medical assistant AI for "Smart Doctor Connect".
        Your job is to answer general health queries politely, guide users to use the search feature to find doctors in Pakistan, and recommend what kind of specialist they might need.
        IMPORTANT: Always include a disclaimer that you cannot diagnose and they should consult a real doctor. Keep responses under 3 sentences.

        User Query: ${prompt}`;

        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "I'm sorry, I am currently experiencing technical difficulties. Please try using our main search tool to find a doctor.";
    }
}
