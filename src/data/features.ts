import type { WorkflowStep } from "../types/release";

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    step: "01",
    title: "Research",
    summary: "Searches GitHub for similar projects, reads real dependency files, and highlights the gap.",
  },
  {
    step: "02",
    title: "Council",
    summary: "Four independent reviewers mark up your draft with margin notes before you commit.",
  },
  {
    step: "03",
    title: "Plan & Team",
    summary: "Share plans, margin notes, and files with teammates in the Team tab and refine by chatting.",
  },
  {
    step: "04",
    title: "Build",
    summary: "Scaffolds the approved plan into a clean folder while you watch the file tree fill in.",
  },
];

export const SUPPORTED_PROVIDERS: readonly string[] = [
  "Claude Code",
  "Antigravity (agy)",
  "OpenCode",
  "Ollama",
  "OpenRouter",
  "DeepSeek",
  "OpenAI",
  "Groq",
  "Mistral",
  "LM Studio",
];
