import { GdgLogo } from "@/components/GdgLogo";
import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content";
import { eventCalendarUrl } from "@/lib/calendar";
import { Wordmark } from "@/components/Wordmark";
import { Countdown } from "@/components/Countdown";
import { AgendaExplorer } from "@/components/AgendaExplorer";
import { SpeakerAvatar } from "@/components/SpeakerAvatar";
import { SITE_URL } from "@/lib/site";
import { HeroIntro } from "@/components/HeroIntro";
import { INTRO_BOOT } from "@/lib/intro";
import { TechMarquee } from "@/components/TechMarquee";
import { MapEmbed } from "@/components/MapEmbed";
import { PresentationCard } from "@/components/PresentationCard";

export default async function Home() {
  const c = await getContent();
  const { event, venue } = c;
  const featured = c.speakers.slice(0, 4);
  const heroPhoto = venue.photos[1] ?? venue.photos[0];
  const facts = [
    ["Fecha", event.dateLabel],
    ["Hora", `${event.timeLabel} · GMT-4`],
    ["Lugar", `${venue.name}, Escuela de Computación UCV`],
    ["Modalidad", `${event.modality} · ${event.price}`],
  ];
  const ticker = [event.name, event.dateLabel, `${event.timeLabel} GMT-4`, "Escuela de Computación · UCV", "Híbrido", event.price];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description,
    startDate: event.startsAt,
    endDate: event.endsAt,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
    inLanguage: "es",
    isAccessibleForFree: true,
    url: SITE_URL,
    image: [`${SITE_URL}/og.png`],
    location: [
      {
        "@type": "Place",
        name: `${venue.name}, ${venue.building}, ${venue.institution}`,
        address: { "@type": "PostalAddress", streetAddress: "Paseo Los Ilustres", addressLocality: "Caracas", postalCode: "1040", addressRegion: "Distrito Capital", addressCountry: "VE" },
      },
      { "@type": "VirtualLocation", url: event.registrationUrl },
    ],
    organizer: { "@type": "Organization", name: event.organizer, url: event.organizerUrl },
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", availability: "https://schema.org/InStock", url: event.registrationUrl },
    performer: c.speakers.map((s) => ({ "@type": "Person", name: s.name })),
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT }} />
      <HeroIntro />
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div aria-hidden="true" className="overflow-hidden bg-ink py-2 text-xs font-medium uppercase tracking-[0.2em] text-white">
          <div className="marquee" style={{ ["--dur" as string]: "30s" }}>
            {[0, 1].map((k) => (
              <p key={k} className="flex shrink-0">
                {ticker.map((t) => (
                  <span key={t} className="px-6">
                    {t}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="float absolute -right-16 top-24 hidden size-44 rounded-full bg-butter md:block" />
        <div aria-hidden="true" className="absolute -bottom-20 -left-16 size-56 rotate-12 rounded-[48px] bg-butter/70" />
        <div className="container-x relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div className="space-y-8">
            <p className="sc-up" style={{ ["--d" as string]: "0s" }}>
              <GdgLogo inline chapter="Caracas" />
            </p>
            <h1 className="sc-up flex flex-wrap items-center gap-x-5 gap-y-4" style={{ ["--d" as string]: "0s" }}>
              <span className="sr-only">DevFest Caracas 2026</span>
              <span aria-hidden="true">
                <Wordmark location="Caracas" />
              </span>
              <span aria-hidden="true" className="pill bg-cyan px-6 py-2 text-[clamp(1.75rem,4.5vw,3rem)] font-medium leading-none">
                2026
              </span>
            </h1>
            <p className="sc-up max-w-xl text-xl leading-relaxed text-balance sm:text-2xl" style={{ ["--d" as string]: "0.08s" }}>
              {event.tagline}
            </p>
            <div className="sc-up flex flex-wrap gap-3" style={{ ["--d" as string]: "0.16s" }}>
              <a href={event.registrationUrl} target="_blank" rel="noopener" className="btn btn-primary">
                Regístrate gratis
              </a>
              <Link href="/agenda" className="btn btn-ghost">
                Ver agenda
              </Link>
            </div>
            <dl className="grid gap-5 sm:grid-cols-2">
              {facts.map(([k, v], i) => (
                <div key={k} className="sc-rail" style={{ ["--d" as string]: `${0.24 + i * 0.08}s` }}>
                  <dt className="font-mono text-sm text-muted">{k}</dt>
                  <dd className="mt-1 font-medium leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="sc-up space-y-5" style={{ ["--d" as string]: "0.12s" }}>
            {heroPhoto && (
              <div className="frame relative aspect-square bg-white">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="sc-zoom object-cover"
                />
              </div>
            )}
            <Countdown startsAt={event.startsAt} endsAt={event.endsAt} />
            <a href={eventCalendarUrl(event, venue)} target="_blank" rel="noopener" className="inline-block text-link underline">
              Añadir a Google Calendar
            </a>
          </div>
        </div>
      </section>
      <TechMarquee />

      <section className="container-x grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5">
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Un día de código, comunidad y Google tech</h2>
          <p className="text-lg leading-relaxed text-muted">{event.description}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Temáticas">
            {event.themes.map((t, i) => (
              <li key={t} className={`pill ${["bg-mint", "bg-cyan", "bg-blush", "bg-butter"][i % 4]}`}>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <Image
          src="/brand/df26-sticker-gdg-caracas.svg"
          alt="Sticker oficial DevFest GDG Caracas 2026"
          width={975}
          height={780}
          unoptimized
          className="mx-auto w-full max-w-lg -rotate-2"
        />
      </section>

      <section className="border-y-2 border-ink bg-white py-20">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Agenda</h2>
            <Link href="/agenda" className="btn btn-ghost">
              Agenda completa
            </Link>
          </div>
          <AgendaExplorer agenda={c.agenda} speakers={c.speakers} event={event} venue={venue} presentations={c.presentations.items} />
        </div>
      </section>

      <section className="container-x py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Speakers</h2>
          <Link href="/speakers" className="btn btn-ghost">
            Ver los {c.speakers.length} speakers
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((s, i) => (
            <li key={s.id} className="group">
              <Link href={`/speakers#${s.id}`} className="block">
                <div className="frame relative aspect-[4/5]">
                  <SpeakerAvatar speaker={s} index={i} />
                </div>
                <p className="mt-3 font-medium">{s.name}</p>
                <p className="text-sm text-muted">{[s.role, s.company].filter(Boolean).join(" · ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y-2 border-ink bg-white py-20">
        <div className="container-x">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Presentaciones</h2>
            <Link href="/presentaciones" className="btn btn-ghost">
              Ver todas las presentaciones
            </Link>
          </div>
          <p className="mb-10 max-w-2xl text-lg text-muted">{c.presentations.intro}</p>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.presentations.items.map((p) => (
              <PresentationCard key={p.id} p={p} />
            ))}
          </ul>
        </div>
      </section>

      <section id="galeria" className="container-x py-20">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Galería</h2>
          <span className="pill">11 de diciembre · UCV</span>
        </div>
        <p className="mb-10 max-w-2xl text-lg text-muted">{c.gallery.lead}</p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {c.gallery.photos.map((ph) => (
            <li
              key={ph.src}
              className={`relative overflow-hidden rounded-[18px] border-2 border-ink bg-card ${
                ph.big ? "col-span-2 row-span-2" : "aspect-square"
              }`}
            >
              <Image
                src={ph.src}
                alt={ph.alt}
                fill
                sizes={ph.big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover"
              />
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={c.gallery.albumUrl} target="_blank" rel="noopener" className="btn btn-primary">
            Ver el álbum completo
          </a>
          <a href={c.gallery.folderUrl} target="_blank" rel="noopener" className="btn btn-ghost">
            Descargar las fotos
          </a>
        </div>
        <p className="mt-4 text-sm text-muted">{c.gallery.note}</p>
      </section>

      <section className="container-x">
        <div className="frame grid bg-sky md:grid-cols-[1fr_minmax(0,26rem)]">
          <div className="space-y-4 p-8 sm:p-12">
            <h2 className="text-4xl font-medium tracking-tight">Nos vemos en la UCV</h2>
            <p className="text-lg">
              {venue.name}
              <br />
              {venue.building}
              <br />
              {venue.institution}
            </p>
            <p className="text-muted">{venue.address}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/sede" className="btn btn-primary">
                Cómo llegar
              </Link>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapsQuery)}`} target="_blank" rel="noopener" className="btn btn-ghost">
                Abrir en Google Maps
              </a>
            </div>
          </div>
          <MapEmbed
            query={venue.mapsQuery}
            title={venue.name}
            auto
            className="relative min-h-80 border-t-2 border-ink bg-white md:border-t-0 md:border-l-2"
          />
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
