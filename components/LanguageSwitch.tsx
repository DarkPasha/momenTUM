"use client";

import { useAuth } from "@/lib/auth";
import { LANGUAGES, useLang, useT } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

/**
 * English or German, switchable anywhere. Before sign-in the choice lives in
 * the browser; afterwards it belongs to the account, so it follows the
 * student to another device once we have a backend.
 */
export function LanguageSwitch() {
  const t = useT();
  const { lang, setLang } = useLang();
  const { account, updateAccount } = useAuth();

  function choose(next: Lang) {
    if (account) updateAccount({ language: next });
    else setLang(next);
  }

  return (
    <div className="filter-row" role="group" aria-label={t("profile.language")}>
      {LANGUAGES.map((option) => (
        <button
          key={option.value}
          type="button"
          className="filter"
          aria-pressed={lang === option.value}
          onClick={() => choose(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
