import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { ANALYTICS_ORIGIN } from "@/features/site/data/analytics.data";
import { RESUME_FILES } from "@/features/site/data/resume.data";

interface Click {
  name: string;
  title?: string;
}

export function analyticsPath(path: string): string {
  return window.location.host.replace(/^www\./, "") + path;
}

export function describeClick(link: HTMLAnchorElement): Click | undefined {
  const url = new URL(link.href, window.location.href);
  if (url.protocol === "mailto:") return { name: "contact-email" };
  if (!url.protocol.startsWith("http")) return undefined;
  if (url.origin !== window.location.origin) {
    return { name: `outbound-${url.hostname}`, title: url.href };
  }
  if (Object.values(RESUME_FILES).some((file) => url.pathname === `/${file}`)) {
    return { name: "cv-download", title: window.location.pathname };
  }
  return undefined;
}

export function useAnalytics() {
  const { pathname } = useLocation();
  const isFirstView = useRef(true);

  useEffect(() => {
    if (!ANALYTICS_ORIGIN) return;
    if (isFirstView.current) {
      isFirstView.current = false;
      return;
    }
    window.goatcounter?.count?.({ path: analyticsPath(pathname) });
  }, [pathname]);

  useEffect(() => {
    if (!ANALYTICS_ORIGIN) return;
    const onClick = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const click = describeClick(link);
      if (!click) return;
      window.goatcounter?.count?.({
        event: true,
        path: analyticsPath(`/${click.name}`),
        title: click.title,
      });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);
}
