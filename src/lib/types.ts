export type SessionFormat = "charla" | "workshop";

export interface EventInfo {
  name: string;
  organizer: string;
  organizerUrl: string;
  tagline: string;
  description: string;
  startsAt: string;
  endsAt: string;
  timezone: string;
  timezoneLabel: string;
  dateLabel: string;
  timeLabel: string;
  modality: string;
  price: string;
  registrationUrl: string;
  themes: string[];
  pending: Record<string, string>;
  sources: string[];
}

export interface AgendaBlock {
  start: string;
  end: string;
  label: string;
}

export interface Session {
  id: string;
  order: number;
  title: string;
  speakerIds: string[];
  format: SessionFormat;
  start: string | null;
  durationMinutes: number | null;
  topics: string[];
  credits?: boolean;
}

export interface Agenda {
  status: string;
  note: string;
  blocks: AgendaBlock[];
  sessions: Session[];
}

export interface Link {
  label: string;
  url: string;
}

export interface Speaker {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  photo: string | null;
  bio: string | null;
  links: Link[];
}

export interface Venue {
  name: string;
  building: string;
  institution: string;
  address: string;
  mapsQuery: string;
  notes: string[];
  access: string | null;
  photos: { src: string; alt: string }[];
}

export interface Organizer {
  name: string;
  role: string;
  company: string | null;
}

export interface Sponsor {
  name: string;
  logo: string;
  url: string;
}

export interface Facilitator {
  name: string;
  role: string;
  company: string | null;
  photo: string | null;
  bio: string | null;
}

export interface Community {
  name: string;
  about: string;
  mission: string;
  initiatives: string[];
  organizers: Organizer[];
  facilitators: Facilitator[];
  sponsors: Sponsor[];
  links: Link[];
  disclaimer: string;
}

export interface FaqItem {
  id: string;
  category: string;
  q: string;
  a: string;
}

export type PresentationFormat = "PDF" | "Slides" | "Web" | "Video";

export interface Presentation {
  id: string;
  sessionId: string | null;
  name: string;
  role: string;
  talk: string;
  format: PresentationFormat;
  cover: string;
  url?: string;
  /** Enlace al minuto exacto de la charla dentro del video del evento. */
  videoUrl: string;
  /** Minuto visible en la tarjeta, por ejemplo "58:18". */
  videoTime: string;
}

export interface PendingPresentation {
  name: string;
  role: string;
  talk: string;
}

export interface ConferenceVideo {
  id: string;
  title: string;
  channel: string;
  url: string;
  poster: string;
}

export interface Presentations {
  intro: string;
  video?: ConferenceVideo;
  items: Presentation[];
  pending: PendingPresentation[];
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  big?: boolean;
}

export interface Gallery {
  lead: string;
  albumUrl: string;
  note: string;
  photos: GalleryPhoto[];
}

export interface SiteContent {
  event: EventInfo;
  agenda: Agenda;
  speakers: Speaker[];
  venue: Venue;
  community: Community;
  faq: FaqItem[];
  presentations: Presentations;
  gallery: Gallery;
}
