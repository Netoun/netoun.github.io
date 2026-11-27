import { useSyncExternalStore } from "react";

const subscribeNever = () => () => {};

export function useIsHydrated() {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
}
