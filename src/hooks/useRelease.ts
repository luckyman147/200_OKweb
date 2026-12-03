import { useEffect, useState } from "react";
import { FALLBACK_RELEASE } from "../config/releaseConfig";
import { fetchReleaseInfo } from "../services/releaseService";
import type { ReleaseInfo } from "../types/release";

export interface ReleaseState {
  readonly release: ReleaseInfo;
  readonly loading: boolean;
  readonly isFallback: boolean;
}

/** Loads the self-hosted Windows release metadata with fallback support. */
export function useRelease(): ReleaseState {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFallback, setIsFallback] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    void fetchReleaseInfo().then((result) => {
      if (!active) return;
      setRelease(result.release);
      setIsFallback(result.isFallback);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { release, loading, isFallback };
}
