import type { ServerPatchAccent } from "@/components/misc/server-unit/server-unit.component";

const EMAIL_ACCENT: ServerPatchAccent = "kirby";
const LINK_ACCENTS = [
  "primary",
  "secondary",
  "tertiary",
] as const satisfies readonly ServerPatchAccent[];

export interface FooterPort {
  id: string;
  number: string;
  label: string;
  url: string;
  address: string;
  scheme: string;
  accent: ServerPatchAccent;
  external: boolean;
}

export interface FooterFile {
  href: string;
  label: string;
  format: string;
  detail: string;
}

export interface FooterPortLink {
  label: string;
  url: string;
}

export function linkAddress(url: string): string {
  if (url.startsWith("mailto:")) return url.slice("mailto:".length);
  const parsed = new URL(url);
  const host = parsed.hostname.replace(/^www\./, "");
  const path = parsed.pathname.replace(/\/+$/, "");
  return `${host}${path}`;
}

export function linkScheme(url: string): string {
  return url.slice(0, url.indexOf(":"));
}

export function toFooterPorts(links: readonly FooterPortLink[]): FooterPort[] {
  let linkIndex = 0;
  return links.map((link, index) => {
    const isEmail = link.url.startsWith("mailto:");
    const accent = isEmail ? EMAIL_ACCENT : LINK_ACCENTS[linkIndex++ % LINK_ACCENTS.length];
    return {
      id: `port-${index + 1}`,
      number: String(index + 1).padStart(2, "0"),
      label: link.label,
      url: link.url,
      address: linkAddress(link.url),
      scheme: linkScheme(link.url),
      accent,
      external: !isEmail,
    };
  });
}

export function restPortId(ports: readonly FooterPort[]): string | null {
  return ports.find((port) => port.scheme === "mailto")?.id ?? null;
}

export interface CablePoint {
  x: number;
  y: number;
}

export interface CableGeometry {
  path: string;
  rackBoot: string;
  portBoot: string;
}

const BOOT_LENGTH = 12;

const round = (value: number) => Math.round(value * 10) / 10;
const point = (x: number, y: number) => `${round(x)} ${round(y)}`;

export function cableGeometry(from: CablePoint, to: CablePoint, index: number): CableGeometry {
  const start = { x: from.x, y: from.y + BOOT_LENGTH - 4 };
  const end = { x: to.x - BOOT_LENGTH, y: to.y };
  const drop = Math.max(start.y + 200 + index * 14, end.y + 40);
  const reach = Math.min(170, 0.45 * (end.x - start.x));

  return {
    path: `M ${point(start.x, start.y)} C ${point(start.x + 6, drop)}, ${point(end.x - reach, end.y + 46)}, ${point(end.x, end.y)}`,
    rackBoot: `M ${point(from.x - 4, from.y - 1)} L ${point(from.x + 4, from.y - 1)} L ${point(from.x + 3, start.y + 1)} L ${point(from.x - 3, start.y + 1)} Z`,
    portBoot: `M ${point(end.x - 1, end.y - 3)} L ${point(to.x, end.y - 5)} L ${point(to.x, end.y + 5)} L ${point(end.x - 1, end.y + 3)} Z`,
  };
}
