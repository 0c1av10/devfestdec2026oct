import { siAndroid, siFirebase, siFlutter, siGooglecloud, siKaggle, type SimpleIcon } from "simple-icons";

export type GoogleTech = { slug: string; title: string } & ({ icon: SimpleIcon } | { src: string });

const si = (icon: SimpleIcon, title = icon.title): GoogleTech => ({ slug: icon.slug, title, icon });

/** Current Google developer products. Marks are trademarks of Google LLC; sources in docs/ASSETS.md. */
export const GOOGLE_TECH: GoogleTech[] = [
  { slug: "gemini", title: "Gemini", src: "/tech/gemini.webp" },
  { slug: "gemma", title: "Gemma", src: "/tech/gemma.svg" },
  { slug: "ai-studio", title: "Google AI Studio", src: "/tech/ai-studio.webp" },
  { slug: "antigravity", title: "Google Antigravity", src: "/tech/antigravity.webp" },
  { slug: "adk", title: "Agent Development Kit", src: "/tech/adk.webp" },
  { slug: "jules", title: "Jules", src: "/tech/jules.webp" },
  { slug: "notebooklm", title: "NotebookLM", src: "/tech/notebooklm.webp" },
  si(siFirebase),
  si(siGooglecloud),
  si(siAndroid),
  si(siFlutter),
  si(siKaggle),
];
