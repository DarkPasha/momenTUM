"use client";

import { useAuth } from "@/lib/auth";
import { useLang, useT } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import type { GroupQuest, Quest, QuestStatus } from "@/lib/types";
import { DifficultyBadge } from "./DifficultyBadge";

const DONE_KEYS = {
  completed: "quest.state.completed",
  skipped: "quest.state.skipped",
  swapped: "quest.state.swapped",
} as const;

/**
 * One quest with its actions. Users tick quests off themselves (honesty
 * system): no photo proof, no location proof.
 */
export function QuestCard({
  quest,
  kicker,
  showSwap = false,
  onRecord,
}: {
  quest: Quest;
  /** Small line above the title, e.g. "Solo sidequest". */
  kicker?: string;
  /** The daily suggestion is swapped instead of skipped. */
  showSwap?: boolean;
  /** Runs after a status was written, e.g. to mark the group as active. */
  onRecord?: (status: QuestStatus) => void;
}) {
  const t = useT();
  const { text } = useLang();
  const { account } = useAuth();
  const { statusOf, record, reset, swapToday } = useProgress();
  const status = statusOf(quest.id);
  const primaryClass = quest.type === "group" ? "btn-blue" : "btn-primary";
  // Only group quests carry a suggested time and place.
  const group = quest.type === "group" ? (quest as GroupQuest) : null;

  function write(status: QuestStatus) {
    record(quest.id, status);
    onRecord?.(status);
  }

  return (
    <article className="card quest-card">
      <div className="quest-kicker">
        <span className={`quest-type ${quest.type}`}>
          {kicker ?? t(quest.type === "group" ? "quest.group" : "quest.solo")}
        </span>
        <DifficultyBadge difficulty={quest.difficulty} />
      </div>

      <h2 className="quest-title">{text(quest.title)}</h2>
      <p className="quest-tip">{text(quest.tip)}</p>

      {group ? (
        <dl className="detail-list">
          <div className="detail">
            <dt>{t("group.when")}</dt>
            <dd>{text(group.when)}</dd>
          </div>
          <div className="detail">
            <dt>{t("group.where")}</dt>
            <dd>{text(group.where)}</dd>
          </div>
        </dl>
      ) : null}

      {group?.addedBy ? (
        <p className="note">{t("group.addedBy", { who: text(group.addedBy) })}</p>
      ) : null}

      {/* Written for students who did not grow up here (persona Ana). */}
      {quest.norm ? (
        <p className="quest-norm">
          <strong>{t("quest.norm")}:</strong> {text(quest.norm)}
        </p>
      ) : null}

      {account?.calmMode ? null : (
        <p className="quest-meta">
          <span className="badge xp">{t("quest.xp", { xp: quest.xp })}</span>
        </p>
      )}

      {status === null || status === "accepted" ? (
        <div className="quest-actions">
          {status === "accepted" ? (
            <button
              type="button"
              className={`btn btn-grow ${primaryClass}`}
              onClick={() => write("completed")}
            >
              {t("quest.done")}
            </button>
          ) : (
            <button
              type="button"
              className={`btn btn-grow ${primaryClass}`}
              onClick={() => write("accepted")}
            >
              {t(quest.type === "group" ? "quest.join" : "quest.accept")}
            </button>
          )}

          {showSwap ? (
            <button type="button" className="btn btn-quiet" onClick={swapToday}>
              {t("quest.swap")}
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => write("skipped")}
            >
              {t("quest.skip")}
            </button>
          )}
        </div>
      ) : (
        <p className={`quest-done ${status}`}>
          <span>{t(DONE_KEYS[status])}</span>
          <button
            type="button"
            className="btn-link"
            onClick={() => reset(quest.id)}
          >
            {t("quest.undo")}
          </button>
        </p>
      )}
    </article>
  );
}
