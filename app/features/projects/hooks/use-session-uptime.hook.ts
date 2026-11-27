import { useEffect, useState } from "react";

const TICK_MS = 1000;

export interface SessionUptime {
  seconds: number | null;
  previous: number | null;
}

const NOT_STARTED: SessionUptime = { seconds: null, previous: null };

export function useSessionUptime(enabled: boolean): SessionUptime {
  const [uptime, setUptime] = useState(NOT_STARTED);

  useEffect(() => {
    if (!enabled) return;
    const read = () => {
      const seconds = Math.floor(performance.now() / 1000);
      setUptime((current) =>
        current.seconds === seconds ? current : { seconds, previous: current.seconds },
      );
    };
    const first = requestAnimationFrame(read);
    const interval = window.setInterval(read, TICK_MS);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(interval);
    };
  }, [enabled]);

  return uptime;
}

export function formatUptime(seconds: number | null): string {
  if (seconds === null) return "--:--:--";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [hours, minutes, seconds % 60].map((part) => String(part).padStart(2, "0")).join(":");
}

export interface UptimeCell {
  place: number;
  char: string;
  from?: string;
}

export function uptimeCells(text: string, previous: string): UptimeCell[] {
  const offset = previous.length - text.length;
  return [...text].map((char, index) => {
    const before = previous[index + offset];
    return {
      place: text.length - index,
      char,
      from: before !== undefined && before !== char ? before : undefined,
    };
  });
}
