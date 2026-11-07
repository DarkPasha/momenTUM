"use client";

// Accounts and the TUM check.
//
// momenTUM is only for verified TUM students, so the only way in is a TUM
// email address. In this version we check the domain and ask for a code that
// the app shows on screen - there is no mail server yet. With Supabase the
// same two steps become one magic link; `lib/storage.ts` and this file are
// the only places that need to change.

import { createContext, useCallback, useContext, useEffect } from "react";
import {
  accountsStore,
  forgetStudent,
  langStore,
  sessionStore,
  useStore,
} from "./storage";
import type { Account, NewAccount } from "./types";

/** Only these domains belong to TUM students and staff. */
export const TUM_DOMAINS = ["tum.de", "mytum.de"];

const TUM_EMAIL = /^[^\s@]+@(mytum\.de|tum\.de)$/i;

/** True for addresses like anna.mueller@tum.de or ge83xyz@mytum.de. */
export function isTumEmail(email: string): boolean {
  return TUM_EMAIL.test(email.trim());
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * The six digit code we would send by email. Shown on screen for now, so the
 * flow can be tested without a mail server.
 */
export function createVerificationCode(): string {
  return String(Math.floor(100_000 + Math.random() * 900_000));
}

type AuthValue = {
  /** The signed-in student, or null. */
  account: Account | null;
  /** Email of the verified address, even before the profile exists. */
  sessionEmail: string | null;
  /** Account that was already created for this address, if any. */
  accountFor: (email: string) => Account | null;
  /** Starts a session for an address whose code was entered correctly. */
  signIn: (email: string) => void;
  /**
   * Creates the profile after the first verification. Only called once the
   * student accepted the privacy notice, which is why we stamp `consentAt`.
   */
  register: (data: NewAccount) => void;
  /** Changes profile fields of the signed-in account, e.g. the interests. */
  updateAccount: (patch: Partial<Omit<NewAccount, "email">>) => void;
  signOut: () => void;
  /** Removes the account and everything stored with it. */
  deleteAccount: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const accounts = useStore(accountsStore);
  const sessionEmail = useStore(sessionStore);
  const lang = useStore(langStore);

  const account =
    accounts.find((entry) => entry.email === sessionEmail) ?? null;

  // The account owns the language choice; the store is what the components
  // read (it also works before anyone signs in). Keep the two in step.
  useEffect(() => {
    if (account && account.language !== lang) langStore.save(account.language);
  }, [account, lang]);

  const accountFor = useCallback(
    (email: string) =>
      accountsStore
        .get()
        .find((entry) => entry.email === normalizeEmail(email)) ?? null,
    [],
  );

  const signIn = useCallback((email: string) => {
    sessionStore.save(normalizeEmail(email));
  }, []);

  const register = useCallback((data: NewAccount) => {
    const email = normalizeEmail(data.email);
    const now = new Date().toISOString();
    const created: Account = {
      ...data,
      email,
      id: crypto.randomUUID(),
      verifiedAt: now,
      consentAt: now,
    };
    accountsStore.save([
      ...accountsStore.get().filter((entry) => entry.email !== email),
      created,
    ]);
    sessionStore.save(email);
    langStore.save(data.language);
  }, []);

  const updateAccount = useCallback(
    (patch: Partial<Omit<NewAccount, "email">>) => {
      const email = sessionStore.get();
      if (!email) return;
      // The address stays as it is: it is the proof of being a TUM student.
      accountsStore.save(
        accountsStore
          .get()
          .map((entry) =>
            entry.email === email ? { ...entry, ...patch } : entry,
          ),
      );
      if (patch.language) langStore.save(patch.language);
    },
    [],
  );

  const signOut = useCallback(() => {
    sessionStore.save(null);
  }, []);

  const deleteAccount = useCallback(() => {
    const email = sessionStore.get();
    if (!email) return;
    forgetStudent(email);
    accountsStore.save(
      accountsStore.get().filter((entry) => entry.email !== email),
    );
    sessionStore.save(null);
  }, []);

  const value: AuthValue = {
    account,
    sessionEmail,
    accountFor,
    signIn,
    register,
    updateAccount,
    signOut,
    deleteAccount,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return value;
}
