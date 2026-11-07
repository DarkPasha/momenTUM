// Counseling contacts and the offers that already exist at TUM.
//
// Two requirements from our concept live in this file:
//   - momenTUM makes no therapeutic claims and always shows where real help is
//   - momenTUM links to existing offers instead of duplicating them
//
// TODO (team, before the field test): add the verified web addresses. We left
// `url` empty on purpose - sending a student who is not doing well to a link
// we guessed would be worse than showing none. Check every address on the TUM
// and Studierendenwerk pages, then fill it in here.

import type { Text } from "./types";

export type Contact = {
  name: string;
  what: Text;
  /** Phone number, if the service has one worth showing. */
  phone?: string;
  /** Verified web address. Empty means "we still have to look it up". */
  url?: string;
};

/** Professional help. Order matters: the most acute one first. */
export const COUNSELING: Contact[] = [
  {
    name: "TelefonSeelsorge",
    what: {
      en: "Free, anonymous and around the clock, by phone or chat. In German.",
      de: "Kostenlos, anonym und rund um die Uhr, telefonisch oder im Chat.",
    },
    phone: "0800 111 0 111",
  },
  {
    name: "Nightline München",
    what: {
      en: "Students listening to students in the evening, in German and English. Not advice, just someone on the line.",
      de: "Studierende hören abends Studierenden zu, auf Deutsch und Englisch. Keine Ratschläge, einfach jemand am Telefon.",
    },
  },
  {
    name: "Psychosoziale und psychotherapeutische Beratung (Studierendenwerk)",
    what: {
      en: "Free counseling for students: stress, exam anxiety, loneliness, crises. Appointments by phone or online.",
      de: "Kostenlose Beratung für Studierende: Stress, Prüfungsangst, Einsamkeit, Krisen. Termine telefonisch oder online.",
    },
  },
  {
    name: "TUM Studienberatung",
    what: {
      en: "The first address for anything about your studies: doubts, changing programs, taking a semester off.",
      de: "Die erste Adresse für alles rund ums Studium: Zweifel, Wechsel, Pausensemester.",
    },
  },
];

/** What TUM already offers for new students. We point at it, we do not copy it. */
export const EXISTING_OFFERS: Contact[] = [
  {
    name: "Fachschaft / student council",
    what: {
      en: "Orientation days before the semester, tutorials and parties of your own department.",
      de: "Orientierungstage vor dem Semester, Tutorien und Feste deines Fachbereichs.",
    },
  },
  {
    name: "ESN TUMi",
    what: {
      en: "Trips, city tours and the Language Café, organised by students for international students.",
      de: "Ausflüge, Stadttouren und das Language Café, von Studierenden für internationale Studierende.",
    },
  },
  {
    name: "TUM Global & Alumni Office",
    what: {
      en: "Buddy program and the Welcome@TUM events for new international students.",
      de: "Buddy-Programm und die Welcome@TUM-Veranstaltungen für neue internationale Studierende.",
    },
  },
  {
    name: "Zentraler Hochschulsport (ZHS)",
    what: {
      en: "Over a hundred sports courses per semester, from volleyball to bouldering.",
      de: "Über hundert Sportkurse pro Semester, von Volleyball bis Bouldern.",
    },
  },
];
