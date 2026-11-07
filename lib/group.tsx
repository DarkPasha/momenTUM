"use client";

// The group of the signed-in student: matching, the quest of the week, and
// the safety actions (block, report, leave, get a new group).
//
// Matching runs against the fixed pool in `lib/data.ts`, which is what a
// Wizard-of-Oz test looks like as well: we know who is available on each
// campus and put four to six of them together. With Supabase the same
// function queries the `users` table instead.

import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { useAuth } from "./auth";
import { daysSince } from "./dates";
import {
  GROUP_QUESTS,
  GROUP_SIZE_MAX,
  GROUP_SIZE_MIN,
  MEMBER_POOL,
} from "./data";
import { groupsStore, saveGroupOf, useStore } from "./storage";
import type {
  Account,
  Group,
  GroupMember,
  GroupQuest,
  GroupState,
  Report,
} from "./types";

/** After this many quiet days we offer a new group (requirement: two weeks). */
export const QUIET_DAYS = 14;

const EMPTY: GroupState = {
  group: null,
  chatUrl: null,
  blocked: [],
  reports: [],
  lastActivityAt: new Date(0).toISOString(),
  leftAt: null,
};

/** How many of the picked interests two students share. */
function overlap(a: string[], b: string[]): number {
  return a.filter((entry) => b.includes(entry)).length;
}

/**
 * Picks the group mates: same campus first, then as much overlap in interests
 * as possible. `exclude` keeps the people from a group someone just left out
 * of the next one. Returns null while the campus is too empty - we would
 * rather say "your group is still forming" than invent a group of two.
 */
export function matchGroup(
  account: Account,
  exclude: string[] = [],
): Group | null {
  const onCampus = MEMBER_POOL.filter(
    (member) => member.campus === account.campus,
  );
  const fresh = onCampus.filter((member) => !exclude.includes(member.id));

  // We would rather hand someone a group with a few familiar faces than no
  // group at all. In a real cohort there are enough new students for this to
  // almost never happen; our pool is small.
  const candidates = fresh.length + 1 >= GROUP_SIZE_MIN ? fresh : onCampus;

  if (candidates.length + 1 < GROUP_SIZE_MIN) return null;

  const mates = [...candidates]
    .sort((a, b) => {
      const diff =
        overlap(b.interests, account.interests) -
        overlap(a.interests, account.interests);
      // Same overlap: keep a stable order instead of a random one.
      return diff !== 0 ? diff : a.id.localeCompare(b.id);
    })
    .slice(0, GROUP_SIZE_MAX - 1)
    // Drop the campus field: inside a group everybody is on the same campus.
    .map<GroupMember>((member) => ({
      id: member.id,
      displayName: member.displayName,
      about: member.about,
      interests: member.interests,
    }));

  return {
    id: `group-${account.campus.toLowerCase()}-${Date.now()}`,
    name: {
      en: `${account.campus} Starters`,
      de: `Starter ${account.campus}`,
    },
    campus: account.campus,
    members: mates,
    formedAt: new Date().toISOString(),
  };
}

/** Week 1 is the week the group was formed. */
export function weekNumberOf(group: Group): number {
  return Math.floor(daysSince(group.formedAt) / 7) + 1;
}

/**
 * The quest of this week. The id carries the week (`group-mensa:w3`) so the
 * same quest can come round again in a later week and still be counted
 * separately in `quest_completions`.
 */
export function questOfWeek(group: Group): GroupQuest {
  const week = weekNumberOf(group);
  const base = GROUP_QUESTS[(week - 1) % GROUP_QUESTS.length];
  return { ...base, id: `${base.id}:w${week}` };
}

/**
 * Who of the others is in this week. We have no other students in this
 * version, so their answer is derived from their id and the quest: stable for
 * the week, different next week. In the real app this is a query.
 */
export function hasJoined(memberId: string, questId: string): boolean {
  const seed = `${memberId}${questId}`;
  let sum = 0;
  for (let index = 0; index < seed.length; index += 1) {
    sum = (sum * 31 + seed.charCodeAt(index)) % 997;
  }
  return sum % 10 < 6;
}

type GroupValue = {
  /** The group without the members this student blocked, or null. */
  group: Group | null;
  /** Every member, blocked ones included - needed to show their names. */
  allMembers: GroupMember[];
  quest: GroupQuest | null;
  week: number;
  /** True once nobody has taken a group quest for two weeks. */
  isQuiet: boolean;
  /** Set if the student left their group and has not been re-matched. */
  leftAt: string | null;
  chatUrl: string | null;
  blocked: string[];
  reports: Report[];
  reportOf: (memberId: string) => Report | undefined;
  setChatUrl: (url: string | null) => void;
  /** A report always blocks the member as well - nobody has to meet them again. */
  report: (memberId: string, reason: string) => void;
  block: (memberId: string) => void;
  unblock: (memberId: string) => void;
  leave: () => void;
  rematch: () => void;
  /** Called when the student joins or finishes the group quest. */
  noteActivity: () => void;
};

const GroupContext = createContext<GroupValue | null>(null);

export function GroupProvider({ children }: { children: React.ReactNode }) {
  const { account } = useAuth();
  const email = account?.email ?? null;
  const all = useStore(groupsStore);
  const state = (email ? all[email] : undefined) ?? EMPTY;

  // First visit: look for a group. Done in an effect, because rendering must
  // not write to storage.
  useEffect(() => {
    if (!account || !email) return;
    if (all[email]) return;
    saveGroupOf(email, {
      ...EMPTY,
      group: matchGroup(account),
      lastActivityAt: new Date().toISOString(),
    });
  }, [account, email, all]);

  const patch = useCallback(
    (changes: Partial<GroupState>) => {
      if (!email) return;
      const current = groupsStore.get()[email] ?? EMPTY;
      saveGroupOf(email, { ...current, ...changes });
    },
    [email],
  );

  const value = useMemo<GroupValue>(() => {
    const visible = state.group
      ? {
          ...state.group,
          members: state.group.members.filter(
            (member) => !state.blocked.includes(member.id),
          ),
        }
      : null;

    return {
      group: visible,
      allMembers: state.group?.members ?? [],
      quest: state.group ? questOfWeek(state.group) : null,
      week: state.group ? weekNumberOf(state.group) : 0,
      // We can only see this student's own participation, so that is what
      // "the group went quiet" means here. With a backend we would look at
      // the whole group's rows.
      isQuiet:
        state.group !== null && daysSince(state.lastActivityAt) >= QUIET_DAYS,
      leftAt: state.leftAt,
      chatUrl: state.chatUrl,
      blocked: state.blocked,
      reports: state.reports,
      reportOf: (memberId) =>
        state.reports.find((entry) => entry.memberId === memberId),
      setChatUrl: (url) => patch({ chatUrl: url }),
      report: (memberId, reason) =>
        patch({
          reports: [
            ...state.reports.filter((entry) => entry.memberId !== memberId),
            { memberId, reason, at: new Date().toISOString() },
          ],
          blocked: state.blocked.includes(memberId)
            ? state.blocked
            : [...state.blocked, memberId],
        }),
      block: (memberId) =>
        patch({
          blocked: state.blocked.includes(memberId)
            ? state.blocked
            : [...state.blocked, memberId],
        }),
      unblock: (memberId) =>
        patch({
          blocked: state.blocked.filter((entry) => entry !== memberId),
        }),
      leave: () =>
        patch({
          group: null,
          chatUrl: null,
          blocked: [],
          leftAt: new Date().toISOString(),
        }),
      rematch: () => {
        if (!account) return;
        const previous = state.group?.members.map((member) => member.id) ?? [];
        patch({
          group: matchGroup(account, previous),
          chatUrl: null,
          blocked: [],
          leftAt: null,
          lastActivityAt: new Date().toISOString(),
        });
      },
      noteActivity: () => patch({ lastActivityAt: new Date().toISOString() }),
    };
  }, [account, state, patch]);

  return <GroupContext.Provider value={value}>{children}</GroupContext.Provider>;
}

export function useGroup(): GroupValue {
  const value = useContext(GroupContext);
  if (!value) {
    throw new Error("useGroup must be used inside a GroupProvider");
  }
  return value;
}
