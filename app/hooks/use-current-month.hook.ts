import { useSyncExternalStore } from "react";

const BUILD_MONTH = __BUILD_DATE__.slice(0, 7);

let visitMonth: string | undefined;

const subscribe = () => () => {};
const getSnapshot = () => (visitMonth ??= new Date().toISOString().slice(0, 7));
const getServerSnapshot = () => BUILD_MONTH;

export function useCurrentMonth(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
