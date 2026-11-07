"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { INTERESTS } from "@/lib/data";
import { useLang, useT } from "@/lib/i18n";
import { InterestPicker } from "./InterestPicker";

/** Turns stored interest ids into the labels of the current language. */
export function interestLabels(ids: string[], lang: "en" | "de"): string[] {
  return INTERESTS.filter((interest) => ids.includes(interest.id)).map(
    (interest) => interest.label[lang],
  );
}

/** Interests on the profile page, editable at any time. */
export function InterestsCard({ interests }: { interests: string[] }) {
  const t = useT();
  const { lang } = useLang();
  const { updateAccount } = useAuth();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<string[]>(interests);

  function startEditing() {
    setDraft(interests);
    setEditing(true);
  }

  function toggle(interestId: string) {
    setDraft(
      draft.includes(interestId)
        ? draft.filter((entry) => entry !== interestId)
        : [...draft, interestId],
    );
  }

  function save() {
    updateAccount({ interests: draft });
    setEditing(false);
  }

  if (editing) {
    return (
      <section className="card card-stack">
        <InterestPicker selected={draft} onToggle={toggle} />
        <div className="quest-actions">
          <button
            type="button"
            className="btn btn-primary btn-grow"
            onClick={save}
          >
            {t("common.save")}
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setEditing(false)}
          >
            {t("common.cancel")}
          </button>
        </div>
      </section>
    );
  }

  const labels = interestLabels(interests, lang);

  return (
    <section className="card card-stack">
      {labels.length > 0 ? (
        <div className="tag-row">
          {labels.map((label) => (
            <span key={label} className="tag">
              {label}
            </span>
          ))}
        </div>
      ) : (
        <p className="note">{t("profile.interestsNone")}</p>
      )}
      <button type="button" className="btn btn-quiet" onClick={startEditing}>
        {t("profile.interestsChange")}
      </button>
      <p className="note">{t("profile.interestsWhy")}</p>
    </section>
  );
}
