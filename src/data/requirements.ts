import type { RequirementItem } from "../types/release";

export const SYSTEM_REQUIREMENTS: readonly RequirementItem[] = [
  {
    label: "Operating System",
    detail: "Windows 10 or Windows 11 (64-bit x64)",
  },
  {
    label: "Python Runtime",
    detail: "Python 3.11+ with backend packages installed",
  },
  {
    label: "AI Provider",
    detail: "At least one CLI (claude, agy, opencode) or an API key / local Ollama",
  },
  {
    label: "Local Data",
    detail: "Stored privately in %USERPROFILE%\\Council (API keys in OS keyring)",
  },
];
