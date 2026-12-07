// Valida referencias cruzadas y assets del contenido JSON.
import { readFileSync, existsSync } from "node:fs";

const read = (f) => JSON.parse(readFileSync(new URL(`../src/content/${f}`, import.meta.url)));
const agenda = read("sessions.json");
const { speakers } = read("speakers.json");
const venue = read("venue.json");
const community = read("community.json");
const errors = [];
const ids = new Set(speakers.map((s) => s.id));
const hhmm = /^([01]\d|2[0-3]):[0-5]\d$/;

for (const s of agenda.sessions) {
  for (const id of s.speakerIds) if (!ids.has(id)) errors.push(`Sesión ${s.id}: speaker desconocido ${id}`);
  if (s.start !== null && !hhmm.test(s.start)) errors.push(`Sesión ${s.id}: hora inválida ${s.start}`);
  if (!["charla", "workshop"].includes(s.format)) errors.push(`Sesión ${s.id}: formato inválido`);
}
for (const sp of speakers) {
  if (sp.photo && !existsSync(new URL(`../public${sp.photo}`, import.meta.url))) errors.push(`Speaker ${sp.id}: falta ${sp.photo}`);
  if (!agenda.sessions.some((s) => s.speakerIds.includes(sp.id))) errors.push(`Speaker ${sp.id}: sin sesión`);
}
for (const f of community.facilitators) if (f.photo && !existsSync(new URL(`../public${f.photo}`, import.meta.url))) errors.push(`Facilitador ${f.name}: falta ${f.photo}`);
for (const p of venue.photos) if (!existsSync(new URL(`../public${p.src}`, import.meta.url))) errors.push(`Sede: falta ${p.src}`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Contenido OK: ${agenda.sessions.length} sesiones, ${speakers.length} speakers.`);
