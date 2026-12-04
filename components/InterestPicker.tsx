"use client";
import { useState } from "react";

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

  const [showAll, setShowAll] = useState(false);
  const visibleInterests = showAll
  ? INTERESTS
      : INTERESTS.slice(0, 6);

  return (
      <>
    <div className="filter-row">
      {visibleInterests.map((interest) => (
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

      <button
        type="button"
        onClick={() => setShowAll(!showAll)}
        aria-expanded={showAll}
        style={{
      display: "flex", alignItems: "center", justifyContent : "center", gap : "6px", marginTop : "12px", padding: "8px", width: "100%", background: "transparent", border: "none", cursor: "pointer"
        }}
        >
        {showAll ? "See less" : "See more interests"}
        <span aria-hidden="true">
            {showAll ? "^" : "⌄"}
        </span>
      </button>
        </>
  );
}
