export interface GuideStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export const DOWNLOAD_STEPS: readonly GuideStep[] = [
  { step: "1", title: "Download the installer", detail: "Click Download for Windows above to get 200-OK-Setup-0.1.0.exe." },
  { step: "2", title: "Run the Windows setup", detail: "Open the .exe file and choose your install folder (includes the bundled backend)." },
  { step: "3", title: "Launch 200 OK", detail: "Open 200 OK from your Desktop or Start Menu—no manual Python setup needed." },
];

export const ACCOUNT_STEPS: readonly GuideStep[] = [
  { step: "1", title: "Switch to Sign up", detail: "On the welcome screen, click the Sign up tab." },
  { step: "2", title: "Enter email & password", detail: "Use a valid email and a password with at least 8 characters." },
  { step: "3", title: "Complete onboarding once", detail: "Pick your pseudo, avatar, stack, default LLM, and notifications—your login stays saved." },
];
