// The quest stream.
//
// Our hand-written quests from `lib/data.ts` come first. After that we keep
// building new ones out of text blocks, so a student who finishes everything
// always gets a fresh quest instead of an empty list. Nothing is locked:
// every difficulty is available from the first minute.

import { CURATED_QUESTS, GROUP_QUESTS, XP_BY_DIFFICULTY } from "./data";
import type { Difficulty, Quest, QuestStatus, Text } from "./types";

/** One sentence with a {place} slot plus the places that fit into it. */
type Template = {
  title: Text;
  tip: Text;
  places: Text[];
  /** Optional note on how this kind of contact works in Germany. */
  norm?: Text;
};

const TEMPLATES: Record<Difficulty, Template[]> = {
  // Easy: tiny steps, over in a few seconds.
  easy: [
    {
      title: {
        en: "Say hi to someone {place}",
        de: "Sag jemandem {place} Hallo",
      },
      tip: {
        en: "One word is enough. No follow-up needed.",
        de: "Ein Wort reicht. Es muss nichts folgen.",
      },
      places: [
        { en: "in the Mensa line", de: "in der Mensaschlange" },
        { en: "in the library", de: "in der Bibliothek" },
        { en: "at the bus stop", de: "an der Bushaltestelle" },
        { en: "in your lecture hall", de: "im Hörsaal" },
        { en: "in the coffee queue", de: "in der Schlange am Kaffeestand" },
        { en: "in your tutorial", de: "in der Übung" },
      ],
    },
    {
      title: {
        en: "Sit next to someone new {place}",
        de: "Setz dich {place} neben jemand Neues",
      },
      tip: {
        en: "Pick a seat you would normally walk past. That is the whole quest.",
        de: "Nimm einen Platz, an dem du normalerweise vorbeigehst. Das ist der ganze Quest.",
      },
      places: [
        { en: "in your lecture", de: "in der Vorlesung" },
        { en: "in the Mensa", de: "in der Mensa" },
        { en: "in the library", de: "in der Bibliothek" },
        { en: "in your tutorial", de: "in der Übung" },
        { en: "in the StudiTUM study room", de: "im StudiTUM-Lernraum" },
      ],
    },
    {
      title: {
        en: "Ask someone a small question {place}",
        de: "Stell jemandem {place} eine kleine Frage",
      },
      tip: {
        en: "\"Is this seat free?\" counts. Small is the point.",
        de: "„Ist der Platz frei?“ zählt. Klein ist genau richtig.",
      },
      places: [
        { en: "in your lecture", de: "in der Vorlesung" },
        { en: "in the Mensa", de: "in der Mensa" },
        { en: "in the library", de: "in der Bibliothek" },
        { en: "at the coffee machine", de: "an der Kaffeemaschine" },
        { en: "in your tutorial", de: "in der Übung" },
      ],
    },
    {
      title: {
        en: "Give someone a genuine compliment {place}",
        de: "Mach jemandem {place} ein ehrliches Kompliment",
      },
      tip: {
        en: "Laptop stickers, notes, shoes – anything you actually noticed.",
        de: "Laptop-Sticker, Notizen, Schuhe – irgendwas, das dir wirklich aufgefallen ist.",
      },
      places: [
        { en: "in your lecture", de: "in der Vorlesung" },
        { en: "in the Mensa", de: "in der Mensa" },
        { en: "in the library", de: "in der Bibliothek" },
        { en: "at your sports session", de: "beim Sport" },
      ],
      norm: {
        en: "Keep it about something the person chose, not about their body. That is the line here.",
        de: "Bezieh es auf etwas, das die Person gewählt hat, nicht auf ihren Körper. Das ist hier die Grenze.",
      },
    },
    {
      title: {
        en: "Take a 15 minute walk {place}",
        de: "Mach einen 15-Minuten-Spaziergang {place}",
      },
      tip: {
        en: "No talking involved. Fresh air counts as momentum too.",
        de: "Ohne Reden. Frische Luft ist auch Momentum.",
      },
      places: [
        { en: "around your campus", de: "über deinen Campus" },
        {
          en: "to a part of campus you have never seen",
          de: "in eine Ecke des Campus, die du noch nie gesehen hast",
        },
        {
          en: "around the block before your next lecture",
          de: "um den Block vor deiner nächsten Vorlesung",
        },
        {
          en: "on your way home instead of taking the tram",
          de: "auf dem Heimweg statt mit der Tram",
        },
      ],
    },
    {
      title: {
        en: "Ask a classmate about {place}",
        de: "Frag jemanden aus dem Kurs nach {place}",
      },
      tip: {
        en: "\"Did you get the last slide?\" is easy and always true.",
        de: "„Hast du die letzte Folie verstanden?“ ist leicht und stimmt immer.",
      },
      places: [
        { en: "today's lecture", de: "der heutigen Vorlesung" },
        { en: "the next deadline", de: "der nächsten Abgabe" },
        { en: "the exam format", de: "der Prüfungsform" },
        { en: "the best coffee on campus", de: "dem besten Kaffee auf dem Campus" },
      ],
    },
  ],

  // Medium: a real conversation, still easy to walk away from.
  medium: [
    {
      title: {
        en: "Ask someone {place} to grab a coffee",
        de: "Frag jemanden {place}, ob ihr einen Kaffee holt",
      },
      tip: {
        en: "Right after it ends works best, while you are both packing up.",
        de: "Direkt danach geht am besten, während ihr beide einpackt.",
      },
      places: [
        { en: "from your lecture", de: "aus deiner Vorlesung" },
        { en: "from your tutorial", de: "aus deiner Übung" },
        { en: "from your study group", de: "aus deiner Lerngruppe" },
        { en: "from your degree program", de: "aus deinem Studiengang" },
      ],
      norm: {
        en: "A coffee invitation is a normal, low-key first step here and is not read as flirting.",
        de: "Eine Einladung auf einen Kaffee ist hier ein normaler, unaufgeregter erster Schritt und kein Flirt.",
      },
    },
    {
      title: {
        en: "Ask someone {place} what they are working on",
        de: "Frag jemanden {place}, woran sie oder er arbeitet",
      },
      tip: {
        en: "People like talking about their own stuff. Let them.",
        de: "Leute reden gern über ihre eigenen Sachen. Lass sie.",
      },
      places: [
        { en: "in the library", de: "in der Bibliothek" },
        { en: "in the StudiTUM study room", de: "im StudiTUM-Lernraum" },
        { en: "in the computer lab", de: "im Rechnerraum" },
        { en: "at the next table in the Mensa", de: "am Nachbartisch in der Mensa" },
      ],
    },
    {
      title: {
        en: "Join a table of people you do not know {place}",
        de: "Setz dich {place} an einen Tisch mit Leuten, die du nicht kennst",
      },
      tip: {
        en: "\"Is this seat taken?\" is all it takes.",
        de: "„Ist hier noch frei?“ reicht völlig.",
      },
      places: [
        { en: "in the Mensa", de: "in der Mensa" },
        { en: "in the cafeteria", de: "in der Cafeteria" },
        { en: "in the StudiTUM lounge", de: "in der StudiTUM-Lounge" },
      ],
      norm: {
        en: "In a full Mensa, asking for a free seat is completely normal – people expect it at lunchtime.",
        de: "In einer vollen Mensa nach einem freien Platz zu fragen, ist völlig normal – mittags rechnet jede:r damit.",
      },
    },
    {
      title: {
        en: "Ask someone {place} to study together this week",
        de: "Frag jemanden {place}, ob ihr diese Woche zusammen lernt",
      },
      tip: {
        en: "A shared deadline is the easiest reason to meet.",
        de: "Eine gemeinsame Abgabe ist der einfachste Grund, sich zu treffen.",
      },
      places: [
        { en: "from your lecture", de: "aus deiner Vorlesung" },
        { en: "from your tutorial", de: "aus deiner Übung" },
        { en: "from your course chat", de: "aus dem Kurschat" },
      ],
    },
    {
      title: {
        en: "Go to one {place} and stay for the whole thing",
        de: "Geh zu einem {place} und bleib bis zum Ende",
      },
      tip: {
        en: "Arrive five minutes early – that is when people actually talk.",
        de: "Komm fünf Minuten früher – dann wird wirklich geredet.",
      },
      places: [
        { en: "student club meeting", de: "Treffen einer Hochschulgruppe" },
        { en: "TUM sports session", de: "TUM-Sportkurs" },
        { en: "student initiative event", de: "Event einer Studierendeninitiative" },
        { en: "department party", de: "Fachschaftsfest" },
      ],
    },
    {
      title: {
        en: "Ask someone {place} to have lunch with you",
        de: "Frag jemanden {place}, ob ihr zusammen essen geht",
      },
      tip: {
        en: "\"I'm heading to the Mensa, want to come?\" Short and easy to say no to.",
        de: "„Ich gehe in die Mensa, kommst du mit?“ Kurz und leicht abzulehnen.",
      },
      places: [
        { en: "from your lecture", de: "aus deiner Vorlesung" },
        { en: "from your tutorial", de: "aus deiner Übung" },
        { en: "from your lab group", de: "aus deinem Praktikum" },
      ],
    },
  ],

  // Bold: the step that actually builds a connection.
  bold: [
    {
      title: {
        en: "Ask a group {place} if you can join them",
        de: "Frag eine Gruppe {place}, ob du mitmachen kannst",
      },
      tip: {
        en: "Groups are usually happy about one more. Worst case: they say no.",
        de: "Gruppen freuen sich meist über eine Person mehr. Schlimmster Fall: ein Nein.",
      },
      places: [
        { en: "playing volleyball", de: "beim Volleyball" },
        { en: "playing basketball", de: "beim Basketball" },
        { en: "kicking a ball around", de: "beim Kicken" },
        { en: "studying in the library", de: "beim Lernen in der Bibliothek" },
        { en: "sitting in the Mensa", de: "in der Mensa" },
      ],
    },
    {
      title: {
        en: "Invite two people {place} to lunch",
        de: "Lade zwei Leute {place} zum Essen ein",
      },
      tip: {
        en: "Two is easier than one: the conversation does not depend on you alone.",
        de: "Zwei ist leichter als einer: Das Gespräch hängt nicht an dir allein.",
      },
      places: [
        { en: "from your lecture", de: "aus deiner Vorlesung" },
        { en: "from your tutorial", de: "aus deiner Übung" },
        { en: "from your study group", de: "aus deiner Lerngruppe" },
      ],
    },
    {
      title: {
        en: "Suggest a {place} to your group and host it",
        de: "Schlag deiner Gruppe {place} vor und organisier es",
      },
      tip: {
        en: "Pick something you would enjoy anyway, so it is fine if only one person comes.",
        de: "Nimm etwas, das dir ohnehin Spaß macht – dann ist es okay, wenn nur eine Person kommt.",
      },
      places: [
        { en: "Mensa lunch", de: "Mensa-Essen" },
        { en: "board game evening", de: "Brettspielabend" },
        { en: "bouldering session", de: "Boulder-Session" },
        { en: "city walk", de: "Stadtspaziergang" },
        { en: "cooking evening", de: "Kochabend" },
      ],
    },
    {
      title: {
        en: "Ask a question in front of your whole {place}",
        de: "Stell vor der ganzen {place} eine Frage",
      },
      tip: {
        en: "Half the room has the same question and nobody dares to ask.",
        de: "Die halbe Reihe hat dieselbe Frage und niemand traut sich.",
      },
      places: [
        { en: "lecture", de: "Vorlesung" },
        { en: "tutorial", de: "Übung" },
        { en: "seminar", de: "Seminar" },
      ],
      norm: {
        en: "Questions are welcome here. Wait for a pause or the end, and keep it short.",
        de: "Fragen sind hier willkommen. Warte auf eine Pause oder das Ende und halte es kurz.",
      },
    },
    {
      title: {
        en: "Talk to someone {place} for five minutes",
        de: "Rede {place} fünf Minuten mit jemandem",
      },
      tip: {
        en: "Ask two follow-up questions. That is the whole trick.",
        de: "Stell zwei Rückfragen. Das ist der ganze Trick.",
      },
      places: [
        { en: "in the Mensa", de: "in der Mensa" },
        { en: "at the bus stop", de: "an der Bushaltestelle" },
        { en: "in the library", de: "in der Bibliothek" },
        { en: "after your lecture", de: "nach der Vorlesung" },
      ],
    },
    {
      title: {
        en: "Ask someone {place} how to stay in touch",
        de: "Frag jemanden {place}, wie ihr in Kontakt bleiben könnt",
      },
      tip: {
        en: "The course chat is a perfectly normal answer to suggest.",
        de: "Der Kurschat ist eine völlig normale Antwort, die du vorschlagen kannst.",
      },
      places: [
        { en: "from your lecture", de: "aus deiner Vorlesung" },
        { en: "from your sports session", de: "aus deinem Sportkurs" },
        { en: "from your study group", de: "aus deiner Lerngruppe" },
      ],
      norm: {
        en: "Asking for a phone number right away can feel like a lot here. A course chat or a \"see you Thursday\" is the usual middle step.",
        de: "Direkt nach der Handynummer zu fragen, kann hier viel sein. Ein Kurschat oder ein „bis Donnerstag“ ist der übliche Zwischenschritt.",
      },
    },
  ],
};

/** Difficulties in the order the mixed stream cycles through them. */
const DIFFICULTY_CYCLE: Difficulty[] = ["easy", "medium", "bold"];

const GENERATED_ID = /^gen-(easy|medium|bold)-(\d+)$/;

/** Puts a place into a sentence in both languages at once. */
function fillPlace(sentence: Text, place: Text): Text {
  return {
    en: sentence.en.replace("{place}", place.en),
    de: sentence.de.replace("{place}", place.de),
  };
}

/**
 * Builds quest number `index` of a difficulty. Same index always gives the
 * same quest, so we can rebuild a quest from its id alone. The index is not
 * capped: once all text combinations are used the wording starts over, but
 * every quest keeps its own id and counts separately.
 */
export function generateQuest(difficulty: Difficulty, index: number): Quest {
  const templates = TEMPLATES[difficulty];
  const template = templates[index % templates.length];
  const place =
    template.places[
      Math.floor(index / templates.length) % template.places.length
    ];

  return {
    id: `gen-${difficulty}-${index}`,
    title: fillPlace(template.title, place),
    tip: template.tip,
    type: "solo",
    difficulty,
    xp: XP_BY_DIFFICULTY[difficulty],
    norm: template.norm,
  };
}

/**
 * Looks up a quest by id: hand-written, generated or a group quest. A group
 * quest id carries the week it belongs to (`group-mensa:w3`), so that part is
 * cut off before looking it up.
 */
export function questById(id: string): Quest | undefined {
  const base = id.split(":")[0];

  const curated = CURATED_QUESTS.find((quest) => quest.id === base);
  if (curated) return curated;

  const group = GROUP_QUESTS.find((quest) => quest.id === base);
  if (group) return group;

  const match = GENERATED_ID.exec(base);
  if (!match) return undefined;
  return generateQuest(match[1] as Difficulty, Number(match[2]));
}

/**
 * Endless list of solo quests of one difficulty: our own quests first, then
 * generated ones.
 */
function soloQuestAt(difficulty: Difficulty, position: number): Quest {
  const curated = CURATED_QUESTS.filter(
    (quest) => quest.type === "solo" && quest.difficulty === difficulty,
  );
  return position < curated.length
    ? curated[position]
    : generateQuest(difficulty, position - curated.length);
}

/** Endless list of solo quests of all difficulties, easy to bold and repeat. */
function mixedQuestAt(position: number): Quest {
  const difficulty = DIFFICULTY_CYCLE[position % DIFFICULTY_CYCLE.length];
  return soloQuestAt(difficulty, Math.floor(position / DIFFICULTY_CYCLE.length));
}

/**
 * A quest leaves the list once it is completed, skipped or swapped.
 * Accepted quests stay, because they still need to be ticked off.
 */
export function closedQuestIds(
  completions: { questId: string; status: QuestStatus }[],
): Set<string> {
  return new Set(
    completions
      .filter((entry) => entry.status !== "accepted")
      .map((entry) => entry.questId),
  );
}

/**
 * The next `count` open solo quests. Because the stream never ends, finishing
 * quests always pulls new ones in.
 */
export function openSoloQuests(
  closed: Set<string>,
  count: number,
  difficulty?: Difficulty,
): Quest[] {
  const open: Quest[] = [];
  for (let position = 0; open.length < count; position += 1) {
    const quest = difficulty
      ? soloQuestAt(difficulty, position)
      : mixedQuestAt(position);
    if (!closed.has(quest.id)) open.push(quest);
  }
  return open;
}
