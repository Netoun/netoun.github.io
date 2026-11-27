import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import type { HeroAnimationOrchestrator, HeroAnimationState } from "./hero-animation.port";
import { INITIAL_HERO_ANIMATION_STATE } from "./use-hero-animation.hook";

export const HeroAnimationContext = createContext<HeroAnimationOrchestrator | null>(null);

export function useHeroAnimation(): HeroAnimationOrchestrator {
  const ctx = useContext(HeroAnimationContext);
  if (!ctx) {
    throw new Error("useHeroAnimation must be used within a HeroAnimationContext provider");
  }
  return ctx;
}

export function useHeroAnimationValue<K extends keyof HeroAnimationState>(
  orchestrator: HeroAnimationOrchestrator,
  key: K,
): HeroAnimationState[K] {
  const getSnapshot = useCallback(() => orchestrator.getState()[key], [orchestrator, key]);
  const getServerSnapshot = useCallback(() => INITIAL_HERO_ANIMATION_STATE[key], [key]);
  return useSyncExternalStore(orchestrator.subscribe, getSnapshot, getServerSnapshot);
}
