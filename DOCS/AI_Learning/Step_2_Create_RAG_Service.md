# Step 2: Create RAG Service 🧠

Now we build the "Brain" that connects the AI to your Clinic's Data.

## 1. Create the Tool Directory

Create folder: `apps/admin-web/lib/ai`

## 2. Define the "Check Schedule" Tool

This function allows the AI to "look up" doctor availability from your Go Backend.

_File: `apps/admin-web/lib/ai/tools.ts`_

```typescript
import { DynamicTool } from "@langchain/core/tools";

export const checkScheduleTool = new DynamicTool({
  name: "check_doctor_schedule",
  description:
    "Use this to check if a doctor is available on a specific date. Input should be the doctor's name or date.",
  func: async (input) => {
    try {
      // Call your Go Backend (Inventory/Schedule API)
      const res = await fetch(
        `http://localhost:8080/api/schedules?query=${input}`,
      );
      if (!res.ok) return "Sorry, I couldn't access the schedule database.";

      const data = await res.json();
      return JSON.stringify(data); // Return raw data to the AI
    } catch (error) {
      return "Error connecting to the clinic database.";
    }
  },
});
```

## 3. Initialize the Agent

The Agent decides _when_ to use the tool.

_File: `apps/admin-web/lib/ai/agent.ts`_

```typescript
import { ChatOllama } from "@langchain/community/chat_models/ollama";
import { initializeAgentExecutorWithOptions } from "langchain/agents";
import { checkScheduleTool } from "./tools";

// 1. Connect to Ollama
const model = new ChatOllama({
  baseUrl: process.env.OLLAMA_BASE_URL, // http://localhost:11434
  model: "llama3",
  temperature: 0, // 0 = precise facts, 1 = creative
});

// 2. Register Tools
const tools = [checkScheduleTool];

// 3. Executor Function
export const runClinicAgent = async (userQuery: string) => {
  const executor = await initializeAgentExecutorWithOptions(tools, model, {
    agentType: "zero-shot-react-description",
    verbose: true, // See the AI's "thought process" in console
  });

  const result = await executor.call({ input: userQuery });
  return result.output;
};
```

✅ **Checkpoint**: You have a TypeScript function `runClinicAgent` that takes a question and answers it using real data.
