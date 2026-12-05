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

export default async function Home() {
  const c = await getContent();
  const { event, venue } = c;
  const featured = c.speakers.slice(0, 4);
  const venuePhoto = venue.photos[1] ?? venue.photos[0];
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
    organizer: { "@type": "Organization", name: event.organizer, url: "https://gdg.community.dev/gdg-caracas/" },
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", availability: "https://schema.org/InStock", url: event.registrationUrl },
    performer: c.speakers.map((s) => ({ "@type": "Person", name: s.name })),
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT }} />
      <HeroIntro />
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div aria-hidden="true" className="float absolute -right-16 top-10 hidden size-44 rounded-full bg-butter md:block" />
        <div aria-hidden="true" className="absolute -bottom-20 -left-16 size-56 rotate-12 rounded-[48px] bg-butter/70" />
        <div className="container-x relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div className="hero-after rise space-y-8">
            <h1 className="flex flex-wrap items-center gap-x-5 gap-y-4">
              <span className="sr-only">DevFest Caracas 2026</span>
              <span aria-hidden="true">
                <Wordmark location="Caracas" />
              </span>
              <span aria-hidden="true" className="pill bg-cyan px-6 py-2 text-[clamp(1.75rem,4.5vw,3rem)] font-medium leading-none">
                2026
              </span>
            </h1>
            <p className="max-w-xl text-xl leading-relaxed text-balance sm:text-2xl">{event.tagline}</p>
            <div className="flex flex-wrap gap-3">
              <a href={event.registrationUrl} target="_blank" rel="noopener" className="btn btn-primary">
                Regístrate gratis
              </a>
              <Link href="/agenda" className="btn btn-ghost">
                Ver agenda
              </Link>
            </div>
          </div>
          <div className="hero-after rise space-y-5 [animation-delay:150ms]">
            <dl className="grid gap-px overflow-hidden rounded-[28px] border-2 border-ink bg-ink">
              {[
                ["Fecha", event.dateLabel],
                ["Hora", `${event.timeLabel} · GMT-4`],
                ["Lugar", `${venue.name}, Escuela de Computación UCV`],
                ["Modalidad", `${event.modality} · ${event.price}`],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 bg-white px-5 py-4">
                  <dt className="font-mono text-sm text-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <Countdown startsAt={event.startsAt} endsAt={event.endsAt} />
            <a href={eventCalendarUrl(event, venue)} target="_blank" rel="noopener" className="inline-block text-link underline">
              Añadir a Google Calendar
            </a>
          </div>
        </div>
      </section>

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
          <AgendaExplorer agenda={c.agenda} speakers={c.speakers} event={event} venue={venue} limit={3} />
        </div>
      </section>

      <section className="container-x py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Speakers</h2>
          <Link href="/speakers" className="btn btn-ghost">
            Los {c.speakers.length} speakers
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
            <Link href="/sede" className="btn btn-primary">
              Cómo llegar
            </Link>
          </div>
          {venuePhoto && (
            <div className="relative aspect-square border-t-2 border-ink md:border-t-0 md:border-l-2">
              <Image src={venuePhoto.src} alt={venuePhoto.alt} fill sizes="(min-width: 768px) 416px, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
