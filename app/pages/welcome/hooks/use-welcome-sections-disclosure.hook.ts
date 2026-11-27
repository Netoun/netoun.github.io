import type { Dispatch, RefObject, SetStateAction } from "react";
import { useEffect, useState } from "react";

interface WelcomeSectionsDisclosure {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export function useWelcomeSectionsDisclosure(
  navRef: RefObject<HTMLElement | null>,
): WelcomeSectionsDisclosure {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setIsOpen(true);
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || nav.contains(document.activeElement)) return;
      setIsOpen(false);
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!(event.relatedTarget instanceof Node) || !nav.contains(event.relatedTarget)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !isOpen) return;
      setIsOpen(false);
      nav.querySelector("button")?.focus();
    };
    const onDocumentPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && nav.contains(event.target)) return;
      setIsOpen(false);
    };

    nav.addEventListener("pointerenter", onPointerEnter);
    nav.addEventListener("pointerleave", onPointerLeave);
    nav.addEventListener("focusout", onFocusOut);
    nav.addEventListener("keydown", onKeyDown);
    if (isOpen) document.addEventListener("pointerdown", onDocumentPointerDown);
    return () => {
      nav.removeEventListener("pointerenter", onPointerEnter);
      nav.removeEventListener("pointerleave", onPointerLeave);
      nav.removeEventListener("focusout", onFocusOut);
      nav.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onDocumentPointerDown);
    };
  }, [isOpen, navRef, setIsOpen]);

  return { isOpen, setIsOpen };
}
