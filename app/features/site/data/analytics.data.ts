import { SITE_URL } from "./site";

export const ANALYTICS_ORIGIN: string | undefined =
  import.meta.env.VITE_ANALYTICS_ORIGIN?.replace(/\/$/, "") || undefined;

const SITE_HOST = new URL(SITE_URL).hostname.replace(/^www\./, "");

export const ANALYTICS_HOSTS: readonly string[] = [SITE_HOST, `www.${SITE_HOST}`];
