// Types mirror the planned Supabase tables (see CLAUDE.md "Data model").
// For this first version everything lives in the browser, but the shapes
// already match the database so swapping in Supabase later is a small step.

export type Campus = "Munich" | "Garching" | "Heilbronn" | "Weihenstephan";

export type QuestType = "solo" | "group";

export type Difficulty = "easy" | "medium" | "bold";

/** The two interface languages. Ana needs English, most students want German. */
export type Lang = "en" | "de";

/**
 * A piece of content in both languages. In Supabase this becomes either two
 * columns (`title_en`, `title_de`) or one jsonb column.
 */
export type Text = Record<Lang, string>;

/** One row of the `quests` table. */
export type Quest = {
  id: string;
  title: Text;
  /** Short, friendly hint on how to start. Never pressuring. */
  tip: Text;
  type: QuestType;
  difficulty: Difficulty;
  xp: number;
  /**
   * How this kind of contact usually works in Germany. Written for students
   * who did not grow up here (persona Ana) and skipped for everyone else.
   */
  norm?: Text;
};

/** A group quest with the time and place we suggest to the group. */
export type GroupQuest = Quest & {
  type: "group";
  /** Suggested day and time, e.g. "Thursday, 12:30". */
  when: Text;
  /** Suggested place, e.g. "the Mensa on your campus". */
  where: Text;
  /** Set when a student council put this event in, so we can credit them. */
  addedBy?: Text;
};

/** Status values of the `quest_completions` table. */
export type QuestStatus = "accepted" | "completed" | "skipped" | "swapped";

/** One row of the `quest_completions` table. */
export type Completion = {
  questId: string;
  status: QuestStatus;
  /** ISO timestamp, so we can later ask: do users take bolder quests over time? */
  at: string;
};

/** One row of `groups` plus its members (`group_members`). */
export type Group = {
  id: string;
  name: Text;
  campus: Campus;
  members: GroupMember[];
  /** ISO date the group was formed. The weekly quest counts from here. */
  formedAt: string;
};

export type GroupMember = {
  id: string;
  displayName: string;
  /** Rough idea of who the others are, shown as one line on the group page. */
  about: Text;
  /** Which of the `INTERESTS` ids this student picked. */
  interests: string[];
};

/**
 * One row of `users`: a verified TUM student.
 * The email is kept because it is the proof that someone studies at TUM.
 */
export type Account = {
  id: string;
  /** Always a @tum.de or @mytum.de address, lower case. */
  email: string;
  displayName: string;
  campus: Campus;
  degreeProgram: string;
  /** Interest ids from `INTERESTS`, used for matching only. */
  interests: string[];
  /** Interface language picked during onboarding, changeable any time. */
  language: Lang;
  /** Hides XP, levels and the progress bar for students who find them childish. */
  calmMode: boolean;
  /** Experienced students can offer to join a group quest as a buddy. */
  openToBuddy: boolean;
  /** When the TUM address was verified. */
  verifiedAt: string;
  /** When the privacy notice was accepted. No account exists without this. */
  consentAt: string;
};

/** The fields a student fills in once, right after verifying their email. */
export type NewAccount = Omit<Account, "id" | "verifiedAt" | "consentAt">;

/** One report a student wrote about a group member. */
export type Report = {
  memberId: string;
  reason: string;
  at: string;
};

/**
 * Everything about one student's group that only exists in the browser:
 * the matched group itself, the chat link somebody pasted, and the safety
 * actions. In Supabase the group lives in `groups` / `group_members`, the
 * reports in their own table.
 */
export type GroupState = {
  /** null while there are not enough new students on this campus yet. */
  group: Group | null;
  /** Link to the group's own chat (WhatsApp, Signal, ...), pasted by a member. */
  chatUrl: string | null;
  /** Member ids this student blocked. They disappear from the group. */
  blocked: string[];
  reports: Report[];
  /** Last time this student took part in a group quest. Drives re-matching. */
  lastActivityAt: string;
  /** Set when the student left the group and has no new one yet. */
  leftAt: string | null;
};

/** The sidequest of one calendar day: one per day, swappable as often as you like. */
export type DailyPick = {
  /** Local date as YYYY-MM-DD. */
  date: string;
  questId: string;
};
