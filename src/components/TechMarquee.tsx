import Image from "next/image";
import { GOOGLE_TECH } from "@/lib/google-tech";
import { MarqueeToggle, MarqueeTrack } from "@/components/Marquee";

export function TechMarquee() {
  return (
    <section aria-labelledby="tech-title" className="border-b-2 border-ink bg-white py-8">
      <div className="container-x mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 id="tech-title" className="font-mono text-sm uppercase tracking-[0.2em] text-muted">
          Tecnologías de Google para developers
        </h2>
        <MarqueeToggle />
      </div>
      <MarqueeTrack duration={36} label="Tecnologías de Google">
        {GOOGLE_TECH.map((tech) => (
          <li key={tech.slug} className="mx-3 flex items-center gap-3 rounded-full border-2 border-ink/10 bg-paper px-5 py-3">
            {"icon" in tech ? (
              <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className="size-7 shrink-0" fill={`#${tech.icon.hex}`}>
                <path d={tech.icon.path} />
              </svg>
            ) : (
              <Image src={tech.src} alt="" width={28} height={28} unoptimized className="size-7 shrink-0 object-contain" />
            )}
            <span className="whitespace-nowrap font-medium">{tech.title}</span>
          </li>
        ))}
      </MarqueeTrack>
    </section>
  );
}
