import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { initializeAgentExecutorWithOptions } from "langchain/agents";
import { checkScheduleTool } from "./tools";

// Initialize Google Gemini LLM
const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
  model: "gemini-2.0-flash", // Correct property name is 'model'
  maxOutputTokens: 2048,
});

const tools = [checkScheduleTool];

/**
 * Main function to run the Clinic AI Agent
 */
export const runClinicAgent = async (userQuery: string) => {
  try {
    // @ts-expect-error - Version mismatch between langchain and @langchain/core Tool types
    const executor = await initializeAgentExecutorWithOptions(tools, model, {
      agentType: "zero-shot-react-description",
      verbose: true,
    });

    const result = await executor.invoke({ input: userQuery });
    return result.output;
  } catch (error) {
    console.error("AI Agent Error:", error);
    return "I'm having trouble connecting to my brain (Gemini). Please ensure the API Key is valid!";
  }
};
