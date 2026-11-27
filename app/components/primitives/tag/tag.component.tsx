import { tagMarkStyle, tagStyle, type TagColor, type TagSize } from "./tag.css";
import { memo } from "react";
import { Glyph } from "../glyph/glyph.component";

const TAG_COLOR_MAP: Record<string, TagColor> = {
  React: "frontend",
  TypeScript: "frontend",
  TS: "frontend",
  JavaScript: "frontend",
  JS: "frontend",
  "Next.js": "frontend",
  Next: "frontend",
  Remix: "frontend",
  Astro: "frontend",
  "React Router": "frontend",
  "React Aria": "frontend",
  "shadcn/ui": "frontend",
  "Tailwind CSS": "frontend",
  "Vanilla Extract": "frontend",
  "CSS + Vanilla Extract": "frontend",
  "CSS / Vanilla Extract": "frontend",
  Vue: "frontend",
  MDX: "frontend",
  Accessibility: "frontend",
  "Design Systems": "frontend",
  Figma: "frontend",
  "anime.js": "frontend",
  Motion: "frontend",

  NestJS: "backend",
  Backend: "backend",
  Node: "backend",
  "Node.js": "backend",
  Bun: "backend",
  Elysia: "backend",
  PostgreSQL: "backend",
  Prisma: "backend",
  Drizzle: "backend",
  MikroORM: "backend",
  Docker: "backend",
  Cloudflare: "backend",
  Keycloak: "backend",
  Ansible: "backend",
  "REST / GraphQL": "backend",
  Zod: "backend",
  SSE: "backend",
  WebSockets: "backend",
  Queue: "backend",
  Queues: "backend",
  Streaming: "backend",
  Monorepo: "backend",
  Monorepos: "backend",

  "Three.js": "creative",
  "Canvas 2D": "creative",
  Canvas: "creative",
  WebGL: "creative",
  WebGPU: "creative",
  Bevy: "creative",
  Game: "creative",
  Creative: "creative",
  Interactive: "creative",
  "Nova.js": "creative",

  Rust: "systems",
  Python: "systems",
  AI: "systems",
  TensorFlow: "systems",
  DialogFlow: "systems",

  Vite: "default",
  Vitest: "default",
  Turbo: "default",
  CLI: "default",
  "Open Source": "default",
  Agile: "default",
  Notion: "default",
  Collaboration: "default",
  "Product Thinking": "default",
  "AI Workflow": "default",
  "Git / CI/CD": "default",
  "Git + CI/CD": "default",
  Web: "default",
};

export function getTagColor(tag: string): TagColor {
  return Object.hasOwn(TAG_COLOR_MAP, tag) ? TAG_COLOR_MAP[tag] : "default";
}

export interface TagProps {
  children: string;
  color?: TagColor;
  size?: TagSize;
  mark?: string;
}

function TagComponent({ children, color, size, mark }: TagProps) {
  const resolvedColor = color ?? getTagColor(children);

  return (
    <span className={tagStyle({ color: resolvedColor, size })}>
      {mark && <Glyph className={tagMarkStyle({ color: resolvedColor })}>{mark}</Glyph>}
      {children}
    </span>
  );
}

export const Tag = memo(TagComponent);
