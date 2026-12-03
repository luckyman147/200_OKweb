export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Do I need to log in every time I open 200 OK?",
    answer: "No. Your session token is stored in the Windows Credential Manager (keyring), so you sign in once.",
  },
  {
    question: "Which AI CLIs and API providers are supported?",
    answer: "Claude Code, Antigravity (agy), OpenCode, plus Ollama, OpenRouter, DeepSeek, OpenAI, Groq, Mistral, LM Studio, or any OpenAI-compatible URL.",
  },
  {
    question: "How does Token Saver (Eco Mode) protect my rate limits?",
    answer: "It routes research, council, and task planning to fast models, caps search queries to 2, runs 2 core reviewers, and batches build tasks.",
  },
  {
    question: "Where are my projects and API keys stored?",
    answer: "Projects and sessions live locally in %USERPROFILE%\\Council, and API keys are stored in your OS keyring.",
  },
];
