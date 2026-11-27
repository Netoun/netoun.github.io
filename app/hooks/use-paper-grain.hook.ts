import { useEffect } from "react";

export const PAPER_GRAIN_ATTRIBUTE = "data-grain";

export function usePaperGrain() {
  useEffect(() => {
    const show = () => document.documentElement.setAttribute(PAPER_GRAIN_ATTRIBUTE, "");
    if (document.readyState === "complete") {
      show();
      return;
    }
    window.addEventListener("load", show, { once: true });
    return () => window.removeEventListener("load", show);
  }, []);
}
