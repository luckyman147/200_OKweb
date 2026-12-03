export interface ShowcaseItem {
  readonly image: string;
  readonly feature: string;
  readonly description: string;
}

export const SHOWCASE_ITEMS: readonly ShowcaseItem[] = [
  { image: "/screenshots/10-research.png", feature: "GitHub Research", description: "Finds similar repos, inspects real dependencies, and highlights gaps." },
  { image: "/screenshots/11-council-review.png", feature: "4-Reviewer Council", description: "Independent reviewers annotate your draft with concrete margin notes." },
  { image: "/screenshots/12-plan-chat.png", feature: "Interactive Plan Chat", description: "Refine architecture, stack, and milestones before generating code." },
  { image: "/screenshots/13-build.png", feature: "Automated Build & Verify", description: "Builds tasks into a clean folder and runs automated checks." },
  { image: "/screenshots/07-team.png", feature: "Team Timer & Live Monitor", description: "Shared hackathon countdown, requirements, deliverables, and teammate LLM status." },
  { image: "/screenshots/06-ai-coach.png", feature: "AI Coach & Guardrails", description: "Tracks your project folder and recommends next steps based on time left." },
  { image: "/screenshots/08-settings-providers.png", feature: "Token Saver (Eco Mode)", description: "Routes non-critical steps to fast models to save ~60% of tokens." },
  { image: "/screenshots/01-login.png", feature: "One-Time Sign In", description: "Sign in once with your session stored securely in the Windows keyring." },
  { image: "/screenshots/02-onboarding-profile.png", feature: "PC Profile & Onboarding", description: "Set your pseudo, avatar, tech stack, and real-time Windows notifications." },
];
