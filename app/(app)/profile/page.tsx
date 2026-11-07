"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { InterestsCard } from "@/components/InterestsCard";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { MomentumCard } from "@/components/MomentumCard";
import { SupportCard } from "@/components/SupportCard";
import { useAuth } from "@/lib/auth";
import { useLang, useT } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { questById } from "@/lib/quests";

export default function ProfilePage() {
  const router = useRouter();
  const t = useT();
  const { lang } = useLang();
  const { account, signOut, updateAccount, deleteAccount } = useAuth();
  const { completions, resetAll, anonymousLog } = useProgress();

  // RequireAccount makes sure we never render this without an account.
  if (!account) return null;

  const completed = completions.filter((entry) => entry.status === "completed");
  const boldCompleted = completed.filter(
    (entry) => questById(entry.questId)?.difficulty === "bold",
  ).length;

  function handleSignOut() {
    signOut();
    router.replace("/signin");
  }

  function handleDelete() {
    if (!window.confirm(t("profile.deleteConfirm"))) return;
    // deleteAccount() also removes the quest rows, the group and today's pick.
    deleteAccount();
    router.replace("/");
  }

  /** Hands the student a file they can send us - or not. Their choice. */
  function handleExport() {
    const blob = new Blob([JSON.stringify(anonymousLog(), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "momentum-quest-log.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <header className="screen-header">
        <h1>{t("profile.title")}</h1>
        <p>{t("profile.sub")}</p>
      </header>

      <MomentumCard />

      <section className="card">
        <dl className="detail-list">
          <div className="detail">
            <dt>{t("profile.name")}</dt>
            <dd>{account.displayName}</dd>
          </div>
          <div className="detail">
            <dt>{t("profile.email")}</dt>
            <dd>{account.email}</dd>
          </div>
          <div className="detail">
            <dt>{t("profile.campus")}</dt>
            <dd>{account.campus}</dd>
          </div>
          <div className="detail">
            <dt>{t("profile.program")}</dt>
            <dd>{account.degreeProgram}</dd>
          </div>
        </dl>
        <p className="note" style={{ marginTop: 12 }}>
          {t("profile.verifiedOn", {
            date: new Date(account.verifiedAt).toLocaleDateString(
              lang === "de" ? "de-DE" : "en-GB",
            ),
          })}
        </p>
      </section>

      <h2 className="section-title">{t("profile.interests")}</h2>
      <InterestsCard interests={account.interests} />

      <h2 className="section-title">{t("profile.settings")}</h2>
      <section className="card card-stack">
        <div className="field">
          <span>{t("profile.language")}</span>
          <LanguageSwitch />
        </div>

        <label className="check">
          <input
            type="checkbox"
            checked={account.calmMode}
            onChange={(event) =>
              updateAccount({ calmMode: event.target.checked })
            }
          />
          <span>
            {t("profile.calmMode")}
            <span className="note"> {t("profile.calmModeHint")}</span>
          </span>
        </label>

        <label className="check">
          <input
            type="checkbox"
            checked={account.openToBuddy}
            onChange={(event) =>
              updateAccount({ openToBuddy: event.target.checked })
            }
          />
          <span>
            {t("profile.buddy")}
            <span className="note"> {t("profile.buddyHint")}</span>
          </span>
        </label>
      </section>

      <h2 className="section-title">{t("profile.stepsTitle")}</h2>
      <section className="card card-stack">
        <dl className="detail-list">
          <div className="detail">
            <dt>{t("profile.completed")}</dt>
            <dd>{completed.length}</dd>
          </div>
          <div className="detail">
            <dt>{t("profile.boldCompleted")}</dt>
            <dd>{boldCompleted}</dd>
          </div>
          <div className="detail">
            <dt>{t("profile.skipped")}</dt>
            <dd>
              {
                completions.filter(
                  (entry) =>
                    entry.status === "skipped" || entry.status === "swapped",
                ).length
              }
            </dd>
          </div>
        </dl>
        <button type="button" className="btn btn-quiet" onClick={handleExport}>
          {t("profile.export")}
        </button>
        <p className="note">{t("profile.exportHint")}</p>
      </section>

      <h2 className="section-title">{t("support.title")}</h2>
      <SupportCard />

      <h2 className="section-title">{t("profile.account")}</h2>
      <section className="card card-stack">
        <button type="button" className="btn btn-quiet" onClick={handleSignOut}>
          {t("profile.signOut")}
        </button>
        <button type="button" className="btn btn-quiet" onClick={resetAll}>
          {t("profile.resetProgress")}
        </button>
        <button type="button" className="btn-link" onClick={handleDelete}>
          {t("profile.delete")}
        </button>
      </section>

      <h2 className="section-title">{t("profile.privacy")}</h2>
      <section className="card card-stack">
        <p className="note">{t("profile.privacyNote")}</p>
        <p className="note">
          <Link href="/privacy">{t("profile.privacyLink")}</Link>
        </p>
      </section>

      <p className="note">{t("common.studentProject")}</p>
    </>
  );
}
