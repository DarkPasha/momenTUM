// Seed data for the first version of the website.
// Later this comes from Supabase; the first prototype may even be run
// "Wizard of Oz" (groups formed and quests sent manually).

import type { Campus, GroupMember, GroupQuest, Quest } from "./types";

/** The campuses a student can pick during onboarding. */
export const CAMPUSES: Campus[] = [
  "Munich",
  "Garching",
  "Heilbronn",
  "Weihenstephan",
];

/**
 * Interests we offer during onboarding. The id is stored on the account and
 * used for matching; the label is only for the screen.
 */
export const INTERESTS: { id: string; label: { en: string; de: string } }[] = [
  { id: "volleyball", label: { en: "Volleyball", de: "Volleyball" } },
  { id: "football", label: { en: "Football", de: "Fußball" } },
  { id: "bouldering", label: { en: "Bouldering", de: "Bouldern" } },
  { id: "running", label: { en: "Running", de: "Laufen" } },
  { id: "cycling", label: { en: "Cycling", de: "Radfahren" } },
  { id: "boardgames", label: { en: "Board games", de: "Brettspiele" } },
  { id: "gaming", label: { en: "Gaming", de: "Gaming" } },
  { id: "cooking", label: { en: "Cooking", de: "Kochen" } },
  { id: "music", label: { en: "Music", de: "Musik" } },
  { id: "photography", label: { en: "Photography", de: "Fotografie" } },
  { id: "hiking", label: { en: "Hiking", de: "Wandern" } },
  { id: "coffee", label: { en: "Coffee", de: "Kaffee" } },
];

/** XP per difficulty, kept in one place so the numbers stay consistent. */
export const XP_BY_DIFFICULTY = { easy: 10, medium: 25, bold: 50 } as const;

/** XP for a group quest. One per week, so it is worth more than a sidequest. */
export const GROUP_QUEST_XP = 40;

/**
 * Hand-written sidequests from our concept. They are the start of the quest
 * stream; `lib/quests.ts` keeps generating more of them, so the list never
 * runs out. Every difficulty is open from the first minute: locking quests
 * behind levels would only add pressure.
 */
export const CURATED_QUESTS: Quest[] = [
  // --- Easy: tiny, almost invisible steps ---
  {
    id: "solo-seat",
    title: {
      en: "Sit next to someone new in your lecture",
      de: "Setz dich in der Vorlesung neben jemand Neues",
    },
    tip: {
      en: "Pick any free seat you would normally walk past. That is the whole quest.",
      de: "Nimm einen freien Platz, an dem du normalerweise vorbeigehst. Das ist der ganze Quest.",
    },
    type: "solo",
    difficulty: "easy",
    xp: XP_BY_DIFFICULTY.easy,
  },
  {
    id: "solo-mensa-hi",
    title: {
      en: "Say hi to someone in the Mensa line",
      de: "Sag jemandem in der Mensaschlange Hallo",
    },
    tip: {
      en: "A short \"hi, long queue today\" counts. No follow-up needed.",
      de: "Ein kurzes „Hi, heute ist die Schlange lang“ zählt. Es muss nichts folgen.",
    },
    type: "solo",
    difficulty: "easy",
    xp: XP_BY_DIFFICULTY.easy,
    norm: {
      en: "Small talk in a queue is normal here, and so is a short answer. Nobody expects a conversation.",
      de: "Kurzer Smalltalk in der Schlange ist hier normal, eine kurze Antwort auch. Niemand erwartet ein Gespräch.",
    },
  },
  {
    id: "solo-question",
    title: {
      en: "Ask a classmate about today's lecture",
      de: "Frag jemanden aus dem Kurs zur heutigen Vorlesung",
    },
    tip: {
      en: "\"Did you get the last slide?\" is an easy opener and always true.",
      de: "„Hast du die letzte Folie verstanden?“ ist ein leichter Einstieg und stimmt immer.",
    },
    type: "solo",
    difficulty: "easy",
    xp: XP_BY_DIFFICULTY.easy,
  },
  {
    id: "solo-walk",
    title: {
      en: "Take a 15 minute walk around campus",
      de: "Mach einen 15-Minuten-Spaziergang über den Campus",
    },
    tip: {
      en: "No talking involved. Fresh air counts as momentum too.",
      de: "Ohne Reden. Frische Luft ist auch Momentum.",
    },
    type: "solo",
    difficulty: "easy",
    xp: XP_BY_DIFFICULTY.easy,
  },

  // --- Medium: a real conversation, still low risk ---
  {
    id: "solo-coffee",
    title: {
      en: "Ask someone from your lecture to grab a coffee",
      de: "Frag jemanden aus deiner Vorlesung, ob ihr einen Kaffee holt",
    },
    tip: {
      en: "Right after the lecture works best, while you are both packing up.",
      de: "Direkt nach der Vorlesung geht am besten, während ihr beide einpackt.",
    },
    type: "solo",
    difficulty: "medium",
    xp: XP_BY_DIFFICULTY.medium,
    norm: {
      en: "Inviting someone for coffee is a normal, low-key first step here. It is not read as flirting.",
      de: "Jemanden auf einen Kaffee einzuladen, ist hier ein normaler, unaufgeregter erster Schritt und wird nicht als Flirt verstanden.",
    },
  },
  {
    id: "solo-studygroup",
    title: {
      en: "Join a study group in the library",
      de: "Setz dich zu einer Lerngruppe in der Bibliothek",
    },
    tip: {
      en: "Ask if the free seat at their table is taken, then ask what they are working on.",
      de: "Frag, ob der freie Platz an ihrem Tisch frei ist, und dann, woran sie arbeiten.",
    },
    type: "solo",
    difficulty: "medium",
    xp: XP_BY_DIFFICULTY.medium,
  },
  {
    id: "solo-club",
    title: {
      en: "Go to one student club or sports session",
      de: "Geh zu einer Hochschulgruppe oder einem Sportkurs",
    },
    tip: {
      en: "Arrive five minutes early, that is when people actually talk.",
      de: "Komm fünf Minuten früher, dann wird wirklich geredet.",
    },
    type: "solo",
    difficulty: "medium",
    xp: XP_BY_DIFFICULTY.medium,
  },
  {
    id: "solo-lunch-ask",
    title: {
      en: "Ask a classmate to have lunch with you",
      de: "Frag jemanden aus dem Kurs, ob ihr zusammen essen geht",
    },
    tip: {
      en: "\"I'm heading to the Mensa, want to come?\" Short and easy to say no to.",
      de: "„Ich gehe in die Mensa, kommst du mit?“ Kurz und leicht abzulehnen.",
    },
    type: "solo",
    difficulty: "medium",
    xp: XP_BY_DIFFICULTY.medium,
  },

  // --- Bold: the step that actually builds a connection ---
  {
    id: "solo-volleyball",
    title: {
      en: "Ask a group playing volleyball if you can join",
      de: "Frag eine Gruppe beim Volleyball, ob du mitspielen kannst",
    },
    tip: {
      en: "Teams are usually happy about one more player. Worst case: they say no.",
      de: "Teams freuen sich meist über einen Spieler mehr. Schlimmster Fall: ein Nein.",
    },
    type: "solo",
    difficulty: "bold",
    xp: XP_BY_DIFFICULTY.bold,
  },
  {
    id: "solo-invite-two",
    title: {
      en: "Invite two people from your lecture to lunch",
      de: "Lade zwei Leute aus deiner Vorlesung zum Essen ein",
    },
    tip: {
      en: "Two is easier than one: the conversation does not depend on you alone.",
      de: "Zwei ist leichter als einer: Das Gespräch hängt nicht an dir allein.",
    },
    type: "solo",
    difficulty: "bold",
    xp: XP_BY_DIFFICULTY.bold,
  },
  {
    id: "solo-host",
    title: {
      en: "Suggest a plan to your group and host it",
      de: "Schlag deiner Gruppe etwas vor und organisier es",
    },
    tip: {
      en: "Pick something you would enjoy anyway, so it is fine if only one person comes.",
      de: "Nimm etwas, das dir ohnehin Spaß macht – dann ist es okay, wenn nur eine Person kommt.",
    },
    type: "solo",
    difficulty: "bold",
    xp: XP_BY_DIFFICULTY.bold,
  },
];

/**
 * The group quests. A group gets one of them per week, together with a
 * suggested time and place so nobody has to organise anything.
 * Student councils can have their campus events added here (`addedBy`);
 * for the prototype we put them in by hand.
 */
export const GROUP_QUESTS: GroupQuest[] = [
  {
    id: "group-mensa",
    title: {
      en: "Have lunch together at the Mensa",
      de: "Essen zusammen in der Mensa",
    },
    tip: {
      en: "Say in the chat whether you are coming. Nobody has to walk in alone.",
      de: "Sag im Chat, ob du kommst. Niemand muss allein reingehen.",
    },
    when: { en: "Thursday, 12:30", de: "Donnerstag, 12:30" },
    where: {
      en: "in front of the Mensa on your campus",
      de: "vor der Mensa auf deinem Campus",
    },
    type: "group",
    difficulty: "easy",
    xp: GROUP_QUEST_XP,
  },
  {
    id: "group-tour",
    title: {
      en: "Give each other a campus tour",
      de: "Zeigt euch gegenseitig den Campus",
    },
    tip: {
      en: "Everyone shows one place they already know: a lab, a cafe, a quiet corner.",
      de: "Jede:r zeigt einen Ort, den sie oder er schon kennt: ein Labor, ein Café, eine ruhige Ecke.",
    },
    when: { en: "Wednesday, 16:00", de: "Mittwoch, 16:00" },
    where: {
      en: "at the main entrance of your campus",
      de: "am Haupteingang deines Campus",
    },
    type: "group",
    difficulty: "easy",
    xp: GROUP_QUEST_XP,
  },
  {
    id: "group-coffee",
    title: {
      en: "Have a coffee together after your lectures",
      de: "Trinkt nach den Vorlesungen zusammen Kaffee",
    },
    tip: {
      en: "Half an hour is plenty. Whoever has time comes along.",
      de: "Eine halbe Stunde reicht. Es kommt, wer Zeit hat.",
    },
    when: { en: "Tuesday, 15:00", de: "Dienstag, 15:00" },
    where: {
      en: "at a cafe on your campus",
      de: "in einem Café auf deinem Campus",
    },
    type: "group",
    difficulty: "easy",
    xp: GROUP_QUEST_XP,
  },
  {
    id: "group-volleyball",
    title: {
      en: "Play one round of volleyball together",
      de: "Spielt eine Runde Volleyball zusammen",
    },
    tip: {
      en: "No skills required. Two against three is a perfectly fine game.",
      de: "Können ist nicht nötig. Zwei gegen drei ist ein völlig okayes Spiel.",
    },
    when: { en: "Friday, 17:00", de: "Freitag, 17:00" },
    where: {
      en: "at the sports fields of your campus",
      de: "auf den Sportplätzen deines Campus",
    },
    type: "group",
    difficulty: "medium",
    xp: GROUP_QUEST_XP,
  },
  {
    id: "group-study",
    title: {
      en: "Study together for two hours",
      de: "Lernt zwei Stunden zusammen",
    },
    tip: {
      en: "Everyone works on their own stuff. Being in the same room is the point.",
      de: "Jede:r macht das Eigene. Es geht nur darum, im selben Raum zu sitzen.",
    },
    when: { en: "Monday, 14:00", de: "Montag, 14:00" },
    where: {
      en: "in the library or a StudiTUM study room",
      de: "in der Bibliothek oder einem StudiTUM-Lernraum",
    },
    type: "group",
    difficulty: "medium",
    xp: GROUP_QUEST_XP,
  },
  {
    id: "group-cook",
    title: {
      en: "Cook something together",
      de: "Kocht zusammen etwas",
    },
    tip: {
      en: "Pasta is a plan. Whoever has the biggest kitchen hosts.",
      de: "Pasta ist ein Plan. Wer die größte Küche hat, lädt ein.",
    },
    when: { en: "Saturday, 18:00", de: "Samstag, 18:00" },
    where: {
      en: "at whoever's flat has room",
      de: "in der WG, in der Platz ist",
    },
    type: "group",
    difficulty: "bold",
    xp: GROUP_QUEST_XP,
  },
  {
    id: "group-council-event",
    title: {
      en: "Go to your student council's campus event together",
      de: "Geht zusammen zum Campus-Event eurer Fachschaft",
    },
    tip: {
      en: "Meet up beforehand and walk in as a group – that is the whole trick.",
      de: "Trefft euch vorher und geht als Gruppe rein – das ist der ganze Trick.",
    },
    when: {
      en: "see your student council's channel",
      de: "siehe Kanal eurer Fachschaft",
    },
    where: {
      en: "on your campus",
      de: "auf deinem Campus",
    },
    addedBy: { en: "your student council", de: "eure Fachschaft" },
    type: "group",
    difficulty: "medium",
    xp: GROUP_QUEST_XP,
  },
];

/** Groups are this small on purpose: big enough to carry, small enough to matter. */
export const GROUP_SIZE_MIN = 4;
export const GROUP_SIZE_MAX = 6;

/**
 * The students we can match someone with. In the real app this is a query on
 * the `users` table; here it is a fixed pool per campus, which is also what a
 * Wizard-of-Oz test looks like. Four of them are our personas.
 */
export const MEMBER_POOL: (GroupMember & { campus: Campus })[] = [
  // --- Garching ---
  {
    id: "g-lena",
    displayName: "Lena",
    campus: "Garching",
    about: {
      en: "First semester Informatics, played volleyball back home",
      de: "Erstes Semester Informatik, hat zu Hause Volleyball gespielt",
    },
    interests: ["volleyball", "coffee", "boardgames"],
  },
  {
    id: "g-jonas",
    displayName: "Jonas",
    campus: "Garching",
    about: {
      en: "Fifth semester Mathematics, happy to show people around",
      de: "Fünftes Semester Mathematik, zeigt gern den Campus",
    },
    interests: ["running", "boardgames", "coffee"],
  },
  {
    id: "g-aylin",
    displayName: "Aylin",
    campus: "Garching",
    about: {
      en: "First semester Physics, new to Munich",
      de: "Erstes Semester Physik, neu in München",
    },
    interests: ["bouldering", "photography", "music"],
  },
  {
    id: "g-mateo",
    displayName: "Mateo",
    campus: "Garching",
    about: {
      en: "Master's Robotics, moved here from Valencia",
      de: "Master Robotik, aus Valencia hergezogen",
    },
    interests: ["football", "cooking", "gaming"],
  },
  {
    id: "g-finn",
    displayName: "Finn",
    campus: "Garching",
    about: {
      en: "First semester Mechanical Engineering, lives in Freimann",
      de: "Erstes Semester Maschinenwesen, wohnt in Freimann",
    },
    interests: ["cycling", "gaming", "hiking"],
  },
  {
    id: "g-sophie",
    displayName: "Sophie",
    campus: "Garching",
    about: {
      en: "First semester Chemistry, looking for a hiking group",
      de: "Erstes Semester Chemie, sucht eine Wandergruppe",
    },
    interests: ["hiking", "cooking", "music"],
  },
  {
    id: "g-rahul",
    displayName: "Rahul",
    campus: "Garching",
    about: {
      en: "Master's Informatics, first weeks in Germany",
      de: "Master Informatik, erste Wochen in Deutschland",
    },
    interests: ["coffee", "running", "photography"],
  },

  {
    id: "g-niklas",
    displayName: "Niklas",
    campus: "Garching",
    about: {
      en: "First semester Electrical Engineering, plays in a band",
      de: "Erstes Semester Elektrotechnik, spielt in einer Band",
    },
    interests: ["music", "gaming", "volleyball"],
  },
  {
    id: "g-ines",
    displayName: "Ines",
    campus: "Garching",
    about: {
      en: "Master's Mathematics, moved here from Lisbon",
      de: "Master Mathematik, aus Lissabon hergezogen",
    },
    interests: ["coffee", "photography", "cooking"],
  },
  {
    id: "g-tim",
    displayName: "Tim",
    campus: "Garching",
    about: {
      en: "First semester Informatics, looking for people to cook with",
      de: "Erstes Semester Informatik, sucht Leute zum Kochen",
    },
    interests: ["cooking", "boardgames", "cycling"],
  },

  // --- Munich ---
  {
    id: "m-emilia",
    displayName: "Emilia",
    campus: "Munich",
    about: {
      en: "First semester Architecture, cycles everywhere",
      de: "Erstes Semester Architektur, fährt überall mit dem Rad hin",
    },
    interests: ["cycling", "photography", "coffee"],
  },
  {
    id: "m-tobias",
    displayName: "Tobias",
    campus: "Munich",
    about: {
      en: "First semester Sport Science, plays in a football team",
      de: "Erstes Semester Sportwissenschaft, spielt im Fußballverein",
    },
    interests: ["football", "running", "cooking"],
  },
  {
    id: "m-yara",
    displayName: "Yara",
    campus: "Munich",
    about: {
      en: "Master's Management, new in Munich",
      de: "Master Management, neu in München",
    },
    interests: ["boardgames", "music", "coffee"],
  },
  {
    id: "m-leo",
    displayName: "Leo",
    campus: "Munich",
    about: {
      en: "First semester Medical Engineering, boulders twice a week",
      de: "Erstes Semester Medizintechnik, bouldert zweimal pro Woche",
    },
    interests: ["bouldering", "gaming", "hiking"],
  },
  {
    id: "m-nora",
    displayName: "Nora",
    campus: "Munich",
    about: {
      en: "First semester Education, cooks for everyone",
      de: "Erstes Semester Pädagogik, kocht für alle",
    },
    interests: ["cooking", "music", "volleyball"],
  },

  {
    id: "m-selin",
    displayName: "Selin",
    campus: "Munich",
    about: {
      en: "First semester Political Science, runs every morning",
      de: "Erstes Semester Politikwissenschaft, läuft jeden Morgen",
    },
    interests: ["running", "coffee", "photography"],
  },
  {
    id: "m-jakob",
    displayName: "Jakob",
    campus: "Munich",
    about: {
      en: "Master's Architecture, new to the city",
      de: "Master Architektur, neu in der Stadt",
    },
    interests: ["cycling", "boardgames", "hiking"],
  },
  {
    id: "m-lin",
    displayName: "Lin",
    campus: "Munich",
    about: {
      en: "First semester Mathematics, from Shanghai",
      de: "Erstes Semester Mathematik, aus Shanghai",
    },
    interests: ["volleyball", "cooking", "gaming"],
  },
  {
    id: "m-elias",
    displayName: "Elias",
    campus: "Munich",
    about: {
      en: "First semester Sport Science, boulders after lectures",
      de: "Erstes Semester Sportwissenschaft, bouldert nach den Vorlesungen",
    },
    interests: ["bouldering", "football", "music"],
  },

  // --- Heilbronn ---
  {
    id: "h-daniel",
    displayName: "Daniel",
    campus: "Heilbronn",
    about: {
      en: "Master's Management, bachelor's at another university",
      de: "Master Management, Bachelor an einer anderen Uni",
    },
    interests: ["running", "coffee", "boardgames"],
  },
  {
    id: "h-ana",
    displayName: "Ana",
    campus: "Heilbronn",
    about: {
      en: "First semester Information Engineering, from Brazil",
      de: "Erstes Semester Information Engineering, aus Brasilien",
    },
    interests: ["cooking", "music", "volleyball"],
  },
  {
    id: "h-paul",
    displayName: "Paul",
    campus: "Heilbronn",
    about: {
      en: "First semester Management, lives next to campus",
      de: "Erstes Semester Management, wohnt neben dem Campus",
    },
    interests: ["gaming", "football", "coffee"],
  },
  {
    id: "h-mira",
    displayName: "Mira",
    campus: "Heilbronn",
    about: {
      en: "Master's Information Systems, always up for a hike",
      de: "Master Wirtschaftsinformatik, immer für eine Wanderung zu haben",
    },
    interests: ["hiking", "photography", "cycling"],
  },
  {
    id: "h-omar",
    displayName: "Omar",
    campus: "Heilbronn",
    about: {
      en: "First semester Management, plays guitar",
      de: "Erstes Semester Management, spielt Gitarre",
    },
    interests: ["music", "boardgames", "bouldering"],
  },

  {
    id: "h-sara",
    displayName: "Sara",
    campus: "Heilbronn",
    about: {
      en: "First semester Information Engineering, new in Heilbronn",
      de: "Erstes Semester Information Engineering, neu in Heilbronn",
    },
    interests: ["volleyball", "coffee", "photography"],
  },
  {
    id: "h-noah",
    displayName: "Noah",
    campus: "Heilbronn",
    about: {
      en: "Master's Management, cycles to campus every day",
      de: "Master Management, fährt täglich mit dem Rad zum Campus",
    },
    interests: ["cycling", "running", "cooking"],
  },
  {
    id: "h-fatima",
    displayName: "Fatima",
    campus: "Heilbronn",
    about: {
      en: "First semester Management, plays board games every week",
      de: "Erstes Semester Management, spielt jede Woche Brettspiele",
    },
    interests: ["boardgames", "gaming", "coffee"],
  },
  {
    id: "h-luis",
    displayName: "Luis",
    campus: "Heilbronn",
    about: {
      en: "Master's Information Systems, from Mexico City",
      de: "Master Wirtschaftsinformatik, aus Mexico City",
    },
    interests: ["football", "music", "hiking"],
  },

  // --- Weihenstephan ---
  {
    id: "w-hanna",
    displayName: "Hanna",
    campus: "Weihenstephan",
    about: {
      en: "First semester Agricultural Science, grew up on a farm",
      de: "Erstes Semester Agrarwissenschaft, auf einem Hof aufgewachsen",
    },
    interests: ["hiking", "cooking", "cycling"],
  },
  {
    id: "w-jan",
    displayName: "Jan",
    campus: "Weihenstephan",
    about: {
      en: "First semester Brewing Science, new in Freising",
      de: "Erstes Semester Brauwesen, neu in Freising",
    },
    interests: ["cooking", "football", "music"],
  },
];
