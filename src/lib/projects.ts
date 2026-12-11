// Single source of truth for the four shipped products and the technologies
// they list. Copy (names, taglines, descriptions) lives in the locale files.

export type TechId =
  | "nextjs"
  | "react"
  | "typescript"
  | "rust"
  | "tauri"
  | "sqlite"
  | "postgresql"
  | "prisma"
  | "neon"
  | "tailwind"
  | "expo"
  | "ios"
  | "android"
  | "stripe"
  | "vercel";

type Tech = {
  label: string;
  file: string;
  /** Brand colour. Omitted for monochrome marks, which follow the text colour. */
  color?: string;
};

export const techs: Record<TechId, Tech> = {
  nextjs: { label: "Next.js", file: "nextdotjs" },
  react: { label: "React", file: "react", color: "#61dafb" },
  typescript: { label: "TypeScript", file: "typescript", color: "#3178c6" },
  rust: { label: "Rust", file: "rust" },
  tauri: { label: "Tauri", file: "tauri", color: "#24c8d8" },
  sqlite: { label: "SQLite", file: "sqlite", color: "#3b9fd1" },
  postgresql: { label: "PostgreSQL", file: "postgresql", color: "#5b8def" },
  prisma: { label: "Prisma", file: "prisma" },
  neon: { label: "Neon", file: "neon", color: "#34d59a" },
  tailwind: { label: "Tailwind CSS", file: "tailwindcss", color: "#06b6d4" },
  expo: { label: "Expo", file: "expo" },
  ios: { label: "iOS", file: "ios" },
  android: { label: "Android", file: "android", color: "#3ddc84" },
  stripe: { label: "Stripe", file: "stripe", color: "#8b84ff" },
  vercel: { label: "Vercel", file: "vercel" },
};

export type ProjectMeta = {
  slug: string;
  image: string;
  /** Public page for the product. */
  url: string;
  /** Same address without the protocol, for display. */
  display: string;
  theme: { bg: string; ink: string; accent: string };
  stack: TechId[];
};

export const projects: ProjectMeta[] = [
  {
    slug: "bjj-champ",
    image: "/bjjchamp/bjjchamp-social.webp",
    url: "https://bjjchamp.net/app",
    display: "bjjchamp.net/app",
    theme: { bg: "#0d1830", ink: "#f3efe4", accent: "#e8bb3d" },
    stack: ["nextjs", "typescript", "postgresql", "stripe", "ios", "android"],
  },
  {
    slug: "jfit",
    image: "/jfit/jfit-social.webp",
    url: "https://jackiesouto.com/jfit",
    display: "jackiesouto.com/jfit",
    theme: { bg: "#07090c", ink: "#f1f4ee", accent: "#8ee03a" },
    stack: [
      "nextjs",
      "typescript",
      "tailwind",
      "prisma",
      "postgresql",
      "neon",
      "stripe",
      "vercel",
      "ios",
      "android",
    ],
  },
  {
    slug: "fructus",
    image: "/fructus/fructus-social.webp",
    url: "https://ismaelsilva.com/fructus",
    display: "ismaelsilva.com/fructus",
    theme: { bg: "#183024", ink: "#f2eedf", accent: "#e6c675" },
    stack: ["rust", "tauri", "react", "typescript", "sqlite", "ios", "android"],
  },
  {
    slug: "veni",
    image: "/veni/veni-social.webp",
    url: "https://ismaelsilva.org/veni",
    display: "ismaelsilva.org/veni",
    theme: { bg: "#0e1d33", ink: "#f4f0e6", accent: "#dcb968" },
    stack: ["expo", "typescript", "nextjs", "neon", "ios", "android"],
  },
];
