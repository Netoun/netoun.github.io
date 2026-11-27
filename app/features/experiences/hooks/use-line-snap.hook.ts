import { setElementVars } from "@vanilla-extract/dynamic";
import { type RefObject, useEffect } from "react";

export function useLineSnap(root: RefObject<HTMLElement | null>, linesVar: string) {
  useEffect(() => {
    const element = root.current;
    if (!element || typeof ResizeObserver === "undefined") return;

    const snap = (content: Element) => {
      const row = content.closest<HTMLElement>("[data-line-row]");
      const cell = row?.firstElementChild;
      if (!row || !cell) return;
      const line = Number.parseFloat(getComputedStyle(cell).lineHeight);
      if (!line) return;
      const height = content.getBoundingClientRect().bottom - row.getBoundingClientRect().top;
      const lines = Math.max(1, Math.ceil(height / line - 0.05));
      setElementVars(row, { [linesVar]: String(lines) });
    };

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) snap(entry.target);
    });
    for (const content of element.querySelectorAll("[data-line-content]"))
      observer.observe(content);
    return () => observer.disconnect();
  }, [root, linesVar]);
}
