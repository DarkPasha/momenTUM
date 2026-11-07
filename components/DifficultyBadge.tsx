"use client";

import { useT } from "@/lib/i18n";
import type { Difficulty } from "@/lib/types";

const KEYS = {
  easy: "difficulty.easy",
  medium: "difficulty.medium",
  bold: "difficulty.bold",
} as const;

/** Difficulty badge. Every difficulty is available from the start. */
export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const t = useT();
  return <span className={`badge ${difficulty}`}>{t(KEYS[difficulty])}</span>;
}
