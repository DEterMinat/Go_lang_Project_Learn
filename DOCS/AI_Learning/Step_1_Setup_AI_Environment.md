# Step 1: Setup AI Environment 🛠️

Before building the AI, we need to prepare the tools.

## 1. Install Ollama (Local LLM)

Ollama allows you to run Llama 3 or Mistral on your own machine.

1.  Download from [ollama.com](https://ollama.com).
2.  Run the installer.
3.  Open your terminal and pull a model:
    ```bash
    ollama pull llama3
    ```
4.  Verify it's running:
    ```bash
    ollama run llama3 "Hello, are you ready?"
    ```
    _(Type `/bye` to exit)_

## 2. Install LangChain in Admin Web

We will use `apps/admin-web` as the host for our AI Chatbot.

1.  Navigate to the folder:
    ```bash
    cd apps/admin-web
    ```
2.  Install packages:

    ```bash
    npm install langchain @langchain/community @langchain/core ollama
    ```

    > **Note for npm users**: If you see a workspace error, ensure your `package.json` points to the local path: `"@luxury-clinic/shared": "file:../../packages/shared"` instead of `workspace:*`.

## 3. Configure Environment

Create/Update your `.env.local` in `apps/admin-web`:

```env
# Point to your local Ollama instance
OLLAMA_BASE_URL=http://localhost:11434
```

✅ **Checkpoint**: You have Ollama running and the libraries installed.
