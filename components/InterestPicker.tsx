"use client";

import { INTERESTS } from "@/lib/data";
import { useLang } from "@/lib/i18n";

/** The chips used during onboarding and on the profile page. */
export function InterestPicker({
  selected,
  onToggle,
}: {
  selected: string[];
  onToggle: (interestId: string) => void;
}) {
  const { text } = useLang();

  return (
    <div className="filter-row">
      {INTERESTS.map((interest) => (
        <button
          key={interest.id}
          type="button"
          className="filter"
          aria-pressed={selected.includes(interest.id)}
          onClick={() => onToggle(interest.id)}
        >
          {text(interest.label)}
        </button>
      ))}
    </div>
  );
}
