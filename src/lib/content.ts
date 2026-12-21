import event from "@/content/event.json";
import agenda from "@/content/sessions.json";
import speakers from "@/content/speakers.json";
import venue from "@/content/venue.json";
import community from "@/content/community.json";
import faq from "@/content/faq.json";
import presentations from "@/content/presentations.json";
import gallery from "@/content/gallery.json";
import type { Agenda, Community, EventInfo, FaqItem, Gallery, Presentations, SiteContent, Speaker, Venue } from "./types";

/**
 * Single access point for event content. v1 reads the JSON files in src/content;
 * a Firestore-backed implementation can replace `getContent` without touching pages.
 */
export interface ContentSource {
  getContent(): Promise<SiteContent>;
}

const jsonSource: ContentSource = {
  async getContent() {
    return {
      event: event as EventInfo,
      agenda: agenda as Agenda,
      speakers: speakers.speakers as Speaker[],
      venue: venue as Venue,
      community: community as Community,
      faq: faq.items as FaqItem[],
      presentations: presentations as Presentations,
      gallery: gallery as Gallery,
    };
  },
};

export const contentSource: ContentSource = jsonSource;

export function getContent() {
  return contentSource.getContent();
}

export function speakerById(content: SiteContent, id: string) {
  return content.speakers.find((s) => s.id === id);
}

export function sessionsBySpeaker(content: SiteContent, id: string) {
  return content.agenda.sessions.filter((s) => s.speakerIds.includes(id));
}
