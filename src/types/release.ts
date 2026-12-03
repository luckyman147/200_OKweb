export type PlatformKey = "windows" | "macos" | "linux" | "unknown";

export interface ReleaseInfo {
  readonly version: string;
  readonly releaseDate: string;
  readonly fileName: string;
  readonly downloadUrl: string;
  readonly sizeLabel: string;
  readonly sha256: string;
  readonly platform: string;
}

export interface ReleaseResult {
  readonly release: ReleaseInfo;
  readonly isFallback: boolean;
}

export interface WorkflowStep {
  readonly step: string;
  readonly title: string;
  readonly summary: string;
}

export interface RequirementItem {
  readonly label: string;
  readonly detail: string;
}
