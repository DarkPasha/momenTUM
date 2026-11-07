"use client";

// Progress of the signed-in student: which quests were accepted, completed,
// skipped or swapped, plus the XP and level derived from those rows.
// The rows have the same shape as the planned `quest_completions` table and
// belong to one account, so every student has their own progress.

import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { todayKey } from "./dates";
import { closedQuestIds, openSoloQuests, questById } from "./quests";
import { useAuth } from "./auth";
import {
  completionsOf,
  completionsStore,
  dailyStore,
  saveCompletionsOf,
  saveDailyOf,
  useHydrated,
  useStore,
} from "./storage";
import type { Completion, Quest, QuestStatus } from "./types";

/** XP needed per level. Level 1 starts at 0 XP. */
export const XP_PER_LEVEL = 100;

/** One line of the file a student can hand us for the evaluation. */
export type LogRow = {
  difficulty: Quest["difficulty"];
  type: Quest["type"];
  status: QuestStatus;
  /** Day only, not the exact time: we want the trend, not a diary. */
  date: string;
};

type ProgressValue = {
  completions: Completion[];
  xp: number;
  level: number;
  /** XP collected inside the current level, 0 to XP_PER_LEVEL. */
  xpInLevel: number;
  /** The one sidequest of today. It stays the same until tomorrow. */
  todaysQuest: Quest;
  statusOf: (questId: string) => QuestStatus | null;
  /** Writes one row, replacing an earlier row for the same quest. */
  record: (questId: string, status: QuestStatus) => void;
  /** Swaps today's sidequest for the next one. Allowed as often as you like. */
  swapToday: () => void;
  /** Forgets a quest completely (used by the "Undo" button). */
  reset: (questId: string) => void;
  /** Clears all progress. Handy for demos and user tests. */
  resetAll: () => void;
  /** The quest rows without anything that could identify the student. */
  anonymousLog: () => { pseudonym: string; exportedAt: string; rows: LogRow[] };
};

const ProgressContext = createContext<ProgressValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { account } = useAuth();
  const email = account?.email ?? null;
  const completions = completionsOf(useStore(completionsStore), email);
  const daily = useStore(dailyStore);
  // Reading the clock while the page is prerendered would bake one day into
  // the static HTML, so we only ask for the date once the browser took over.
  const hydrated = useHydrated();
  const today = hydrated ? todayKey() : "";
  const pick = email && hydrated ? daily[email] : undefined;

  const record = useCallback(
    (questId: string, status: QuestStatus) => {
      if (!email) return;
      saveCompletionsOf(email, [
        ...completionsOf(completionsStore.get(), email).filter(
          (entry) => entry.questId !== questId,
        ),
        { questId, status, at: new Date().toISOString() },
      ]);
    },
    [email],
  );

  const reset = useCallback(
    (questId: string) => {
      if (!email) return;
      saveCompletionsOf(
        email,
        completionsOf(completionsStore.get(), email).filter(
          (entry) => entry.questId !== questId,
        ),
      );
    },
    [email],
  );

  const resetAll = useCallback(() => {
    if (email) saveCompletionsOf(email, []);
  }, [email]);

  const statusOf = useCallback(
    (questId: string) =>
      completions.find((entry) => entry.questId === questId)?.status ?? null,
    [completions],
  );

  // XP only counts completed quests. Skipping or swapping costs nothing.
  const xp = useMemo(
    () =>
      completions
        .filter((entry) => entry.status === "completed")
        .reduce((sum, entry) => sum + (questById(entry.questId)?.xp ?? 0), 0),
    [completions],
  );

  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpInLevel = xp % XP_PER_LEVEL;

  // One sidequest per day. The next open quest of the stream becomes today's
  // quest and is written down, so it does not change while the day goes on -
  // not when XP come in, and not when a quest on the Quests page is ticked
  // off. Finishing it does not pull in a new one either: one per day is the
  // promise, and the Quests page is there for anyone who wants more.
  const storedToday =
    pick && pick.date === today ? questById(pick.questId) : undefined;
  const todaysQuest =
    storedToday ?? openSoloQuests(closedQuestIds(completions), 1)[0];

  useEffect(() => {
    if (!email || !hydrated || storedToday) return;
    saveDailyOf(email, { date: today, questId: todaysQuest.id });
  }, [email, hydrated, storedToday, today, todaysQuest.id]);

  const swapToday = useCallback(() => {
    if (!email) return;
    record(todaysQuest.id, "swapped");
    const closed = closedQuestIds([
      ...completionsOf(completionsStore.get(), email),
      { questId: todaysQuest.id, status: "swapped" as QuestStatus },
    ]);
    saveDailyOf(email, {
      date: today,
      questId: openSoloQuests(closed, 1)[0].id,
    });
  }, [email, record, today, todaysQuest.id]);

  const anonymousLog = useCallback(() => {
    const rows: LogRow[] = completions
      .map((entry) => {
        const quest = questById(entry.questId);
        if (!quest) return null;
        return {
          difficulty: quest.difficulty,
          type: quest.type,
          status: entry.status,
          date: entry.at.slice(0, 10),
        };
      })
      .filter((row): row is LogRow => row !== null)
      .sort((a, b) => a.date.localeCompare(b.date));

    return {
      // A fresh id every time: the file cannot be traced back to the account.
      pseudonym: crypto.randomUUID(),
      exportedAt: new Date().toISOString(),
      rows,
    };
  }, [completions]);

  const value: ProgressValue = {
    completions,
    xp,
    level,
    xpInLevel,
    todaysQuest,
    statusOf,
    record,
    swapToday,
    reset,
    resetAll,
    anonymousLog,
  };

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress(): ProgressValue {
  const value = useContext(ProgressContext);
  if (!value) {
    throw new Error("useProgress must be used inside a ProgressProvider");
  }
  return value;
}
