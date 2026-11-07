"use client";

// Browser storage. This is the only file that touches localStorage, so
// replacing it with Supabase later is a contained change.
//
// Each store maps to one of the planned tables:
//   accounts     -> `users`
//   session      -> whatever Supabase Auth returns after a magic link
//   completions  -> `quest_completions`, one list per account
//   groups       -> `groups` + `group_members` + reports, one entry per account
//   daily        -> which sidequest an account got on which day
//   lang         -> interface language, also needed before anyone signs in

import { useSyncExternalStore } from "react";
import type { Account, Completion, DailyPick, GroupState, Lang } from "./types";

type Store<T> = {
  /** Lets React know when the value changed (also in another browser tab). */
  subscribe: (listener: () => void) => () => void;
  /** The current value from the browser. */
  get: () => T;
  /** The server has no browser storage, so the first render starts empty. */
  getOnServer: () => T;
  save: (value: T) => void;
};

/**
 * One named value in localStorage. React re-renders whenever get() returns a
 * new object, so we parse the stored string only when it really changed.
 */
function createStore<T>(key: string, empty: T): Store<T> {
  let cachedRaw: string | null = null;
  let cached: T = empty;
  const listeners = new Set<() => void>();

  return {
    subscribe(listener) {
      listeners.add(listener);
      window.addEventListener("storage", listener);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", listener);
      };
    },

    get() {
      let raw: string | null = null;
      try {
        raw = window.localStorage.getItem(key);
      } catch {
        // Private mode or blocked storage: run without saved data.
        return cached;
      }
      if (raw !== cachedRaw) {
        cachedRaw = raw;
        try {
          cached = raw ? (JSON.parse(raw) as T) : empty;
        } catch {
          cached = empty;
        }
      }
      return cached;
    },

    getOnServer() {
      return empty;
    },

    save(value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Keep the value in memory for this session.
        cachedRaw = null;
        cached = value;
      }
      listeners.forEach((listener) => listener());
    },
  };
}

/** All accounts created on this device (stands in for the `users` table). */
export const accountsStore = createStore<Account[]>("momentum.accounts.v1", []);

/** Email of the signed-in student, or null. Stands in for the auth session. */
export const sessionStore = createStore<string | null>(
  "momentum.session.v1",
  null,
);

/**
 * Interface language. It lives outside the account because the sign-in and
 * privacy pages need it before anybody has an account. English is the
 * default: a student who cannot read German must not be locked out.
 */
export const langStore = createStore<Lang>("momentum.lang.v1", "en");

/**
 * Quest rows of every account on this device, keyed by TUM address. Keeping
 * them apart means two students can use the same browser without seeing each
 * other's progress - in Supabase this is the `user_id` column plus Row Level
 * Security.
 */
export const completionsStore = createStore<Record<string, Completion[]>>(
  "momentum.completions.v2",
  {},
);

/** Group of every account on this device, keyed by TUM address. */
export const groupsStore = createStore<Record<string, GroupState>>(
  "momentum.groups.v1",
  {},
);

/** Today's sidequest per account, so it stays the same all day. */
export const dailyStore = createStore<Record<string, DailyPick>>(
  "momentum.daily.v1",
  {},
);

/** Empty list that keeps its identity, so React does not re-render for nothing. */
const NO_COMPLETIONS: Completion[] = [];

/** The rows of one student. */
export function completionsOf(
  all: Record<string, Completion[]>,
  email: string | null,
): Completion[] {
  if (!email) return NO_COMPLETIONS;
  return all[email] ?? NO_COMPLETIONS;
}

/** Replaces the rows of one student, leaving the other accounts untouched. */
export function saveCompletionsOf(email: string, rows: Completion[]) {
  completionsStore.save({ ...completionsStore.get(), [email]: rows });
}

/** Replaces the group of one student. */
export function saveGroupOf(email: string, state: GroupState) {
  groupsStore.save({ ...groupsStore.get(), [email]: state });
}

/** Replaces today's pick of one student. */
export function saveDailyOf(email: string, pick: DailyPick) {
  dailyStore.save({ ...dailyStore.get(), [email]: pick });
}

/** Removes everything stored for one student. */
export function forgetStudent(email: string) {
  const completions = { ...completionsStore.get() };
  delete completions[email];
  completionsStore.save(completions);

  const groups = { ...groupsStore.get() };
  delete groups[email];
  groupsStore.save(groups);

  const daily = { ...dailyStore.get() };
  delete daily[email];
  dailyStore.save(daily);
}

/** Reads a store in a component. */
export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.getOnServer);
}

const noopSubscribe = () => () => {};

/**
 * False during the first render (which has to match the prerendered HTML),
 * true once the browser took over. Used to avoid showing the sign-in screen
 * to a student who is actually signed in.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
