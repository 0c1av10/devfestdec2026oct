import Image from "next/image";
import type { Speaker } from "@/lib/types";

const TINTS = ["bg-mint", "bg-cyan", "bg-blush", "bg-butter"];

export function SpeakerAvatar({ speaker, index = 0, sizes = "(min-width: 768px) 280px, 50vw" }: { speaker: Speaker; index?: number; sizes?: string }) {
  if (speaker.photo) {
    return (
      <Image
        src={speaker.photo}
        alt={`Foto de ${speaker.name}`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  const initials = speaker.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-2 ${TINTS[index % TINTS.length]}`}>
      <span aria-hidden="true" className="text-5xl font-bold tracking-tight">
        {initials}
      </span>
      <span className="font-mono text-xs">Foto por confirmar</span>
    </div>
  );
}
