"use client";

import { useState } from "react";
import { QuestCard } from "@/components/QuestCard";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { useLang, useT } from "@/lib/i18n";
import type { StringKey } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { closedQuestIds, openSoloQuests, questById } from "@/lib/quests";
import type { Difficulty } from "@/lib/types";

const FILTERS: { value: "all" | Difficulty; key: StringKey }[] = [
  { value: "all", key: "quests.all" },
  { value: "easy", key: "difficulty.easy" },
  { value: "medium", key: "difficulty.medium" },
  { value: "bold", key: "difficulty.bold" },
];

type Filter = (typeof FILTERS)[number]["value"];

/** How many open quests we show at once, and how many "Show more" adds. */
const PAGE_SIZE = 6;

export default function QuestsPage() {
  const t = useT();
  const { text } = useLang();
  const [filter, setFilter] = useState<Filter>("all");
  const [count, setCount] = useState(PAGE_SIZE);
  const { completions } = useProgress();

  const closed = closedQuestIds(completions);
  const open = openSoloQuests(
    closed,
    count,
    filter === "all" ? undefined : filter,
  );

  // Most recently finished first, so people see what they just did.
  const done = completions
    .filter((entry) => entry.status === "completed")
    .sort((a, b) => b.at.localeCompare(a.at));

  return (
    <>
      <header className="screen-header">
        <h1>{t("quests.title")}</h1>
        <p>{t("quests.sub")}</p>
      </header>

      <div className="filter-row" role="group" aria-label={t("quests.filterLabel")}>
        {FILTERS.map((option) => (
          <button
            key={option.value}
            type="button"
            className="filter"
            aria-pressed={filter === option.value}
            onClick={() => {
              setFilter(option.value);
              setCount(PAGE_SIZE);
            }}
          >
            {t(option.key)}
          </button>
        ))}
      </div>

      <div className="card-stack">
        {open.map((quest) => (
          <QuestCard key={quest.id} quest={quest} />
        ))}
      </div>

      <button
        type="button"
        className="btn btn-quiet"
        onClick={() => setCount(count + PAGE_SIZE)}
      >
        {t("quests.more")}
      </button>

      {done.length > 0 ? (
        <>
          <h2 className="section-title">
            {t("quests.doneTitle", { count: done.length })}
          </h2>
          <section className="card">
            <ul className="member-list">
              {done.map((entry) => {
                const quest = questById(entry.questId);
                if (!quest) return null;
                return (
                  <li key={entry.questId} className="member">
                    <span>{text(quest.title)}</span>
                    <span className="member-state">
                      <DifficultyBadge difficulty={quest.difficulty} />
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      ) : null}
    </>
  );
}
