"use client";

import Link from "next/link";
import { MomentumCard } from "@/components/MomentumCard";
import { QuestCard } from "@/components/QuestCard";
import { useAuth } from "@/lib/auth";
import { hasJoined, useGroup } from "@/lib/group";
import { useLang, useT } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";

export default function TodayPage() {
  const t = useT();
  const { text } = useLang();
  const { todaysQuest, statusOf } = useProgress();
  const { account } = useAuth();
  const { group, quest, noteActivity } = useGroup();

  const joinedCount = group && quest
    ? group.members.filter((member) => hasJoined(member.id, quest.id)).length +
      (statusOf(quest.id) ? 1 : 0)
    : 0;

  return (
    <>
      <header className="screen-header">
        <h1>{t("today.greeting", { name: account?.displayName ?? "" })}</h1>
        <p>{t("today.sub")}</p>
      </header>

      <MomentumCard />

      <h2 className="section-title">{t("today.sidequest")}</h2>
      <QuestCard quest={todaysQuest} kicker={t("quest.solo")} showSwap />
      <p className="note">{t("today.oneADay")}</p>

      <h2 className="section-title">{t("today.groupWeek")}</h2>
      {group && quest ? (
        <>
          <QuestCard
            quest={quest}
            kicker={t("quest.group")}
            onRecord={noteActivity}
          />
          <section className="card">
            <p className="quest-meta">
              {t("today.joined", {
                joined: joinedCount,
                total: group.members.length + 1,
                group: text(group.name),
              })}
            </p>
            <p className="note" style={{ marginTop: 8 }}>
              {t("today.notAlone")} <Link href="/group">{t("today.seeGroup")}</Link>
            </p>
          </section>
        </>
      ) : (
        <section className="card">
          <p className="note">
            <Link href="/group">{t("group.waitingTitle")}</Link>
          </p>
        </section>
      )}

      <p className="note">
        <Link href="/support">{t("today.notWell")}</Link>
      </p>
    </>
  );
}
