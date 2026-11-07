"use client";

import { useAuth } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { useProgress, XP_PER_LEVEL } from "@/lib/progress";

/**
 * Shows level, XP and the progress bar we call "momentum". Students who find
 * that childish can switch it off in their profile (calm mode), and then this
 * card simply disappears - the quests stay the same.
 */
export function MomentumCard() {
  const t = useT();
  const { account } = useAuth();
  const { level, xp, xpInLevel } = useProgress();
  const percent = (xpInLevel / XP_PER_LEVEL) * 100;

  if (account?.calmMode) return null;

  return (
    <section className="card momentum" aria-label={t("momentum.label")}>
      <div className="momentum-top">
        <span className="momentum-level">{t("momentum.level", { level })}</span>
        <span className="momentum-xp">{t("momentum.xpTotal", { xp })}</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={XP_PER_LEVEL}
        aria-valuenow={xpInLevel}
        aria-label={t("momentum.bar")}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="momentum-hint">
        {t("momentum.hint", {
          xp: XP_PER_LEVEL - xpInLevel,
          level: level + 1,
        })}
      </p>
    </section>
  );
}
