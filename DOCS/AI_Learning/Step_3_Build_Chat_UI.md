# Step 3: Build Chat UI 💬

Let's visualize the AI on your website using Next.js.

## 1. Create the API Route

Since LangChain runs on the server (Node.js), we need an API endpoint for the frontend to call.

_File: `apps/admin-web/app/api/chat/route.ts`_

```typescript
import { NextResponse } from "next/server";
import { runClinicAgent } from "@/lib/ai/agent";

export async function POST(req: Request) {
  const { message } = await req.json();

  // Ask the AI
  const response = await runClinicAgent(message);

  return NextResponse.json({ reply: response });
}
```

## 2. Create the Chat Component

Using Tailwind CSS and DaisyUI.

_File: `apps/admin-web/components/AIChatWidget.tsx`_

```tsx
"use client";
import { useState } from "react";

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<
    { role: "user" | "bot"; text: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add User Message
    const userMsg = input;
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    // Call API
    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ message: userMsg }),
    });
    const data = await res.json();

    // Add Bot Message
    setMessages((prev) => [...prev, { role: "bot", text: data.reply }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          className="btn btn-circle btn-primary btn-lg shadow-xl"
          onClick={() => setIsOpen(true)}
        >
          🤖
        </button>
      )}

      {isOpen && (
        <div className="card w-80 h-96 bg-base-100 shadow-2xl border border-primary/20 flex flex-col">
          <div className="card-header bg-primary text-primary-content p-3 flex justify-between items-center rounded-t-2xl">
            <span className="font-bold">Clinic Assistant</span>
            <button
              className="btn btn-xs btn-ghost"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}
              >
                <div
                  className={`chat-bubble ${m.role === "user" ? "chat-bubble-primary" : "chat-bubble-secondary"}`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <span className="loading loading-dots loading-xs ml-4"></span>
            )}
          </div>

          <div className="p-2 border-t flex gap-2">
            <input
              className="input input-bordered input-sm flex-1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask about availability..."
            />
            <button className="btn btn-sm btn-primary" onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
```

✅ **Checkpoint**: You have a floating chat widget that talks to your backend AI.
