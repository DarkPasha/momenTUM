"use client";

import { useState } from "react";
import { QuestCard } from "@/components/QuestCard";
import { OffersCard } from "@/components/OffersCard";
import { interestLabels } from "@/components/InterestsCard";
import { useAuth } from "@/lib/auth";
import { hasJoined, useGroup } from "@/lib/group";
import { useLang, useT } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";

/** Initials for the avatar circle, e.g. "Lea" -> "LE". */
function initials(name: string) {
  return name.slice(0, 2).toUpperCase();
}

export default function GroupPage() {
  const t = useT();
  const { lang, text } = useLang();
  const { account } = useAuth();
  const { statusOf } = useProgress();
  const {
    group,
    allMembers,
    quest,
    week,
    isQuiet,
    leftAt,
    chatUrl,
    blocked,
    reportOf,
    setChatUrl,
    report,
    block,
    unblock,
    leave,
    rematch,
    noteActivity,
  } = useGroup();

  const [reporting, setReporting] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [chatDraft, setChatDraft] = useState("");
  const [editingChat, setEditingChat] = useState(false);
  const [chatError, setChatError] = useState(false);

  // RequireAccount makes sure we never render this without an account.
  if (!account) return null;

  function sendReport(memberId: string) {
    report(memberId, reason.trim());
    setReporting(null);
    setReason("");
  }

  function saveChat() {
    const url = chatDraft.trim();
    if (!/^https:\/\/\S+$/.test(url)) {
      setChatError(true);
      return;
    }
    setChatError(false);
    setChatUrl(url);
    setEditingChat(false);
  }

  function handleLeave() {
    if (window.confirm(t("group.leaveConfirm"))) leave();
  }

  // No group yet: either the campus is still too empty, or this student left.
  if (!group) {
    return (
      <>
        <header className="screen-header">
          <h1>{t("group.waitingTitle")}</h1>
        </header>
        <section className="card card-stack">
          <p>
            {leftAt
              ? t("group.left")
              : t("group.waitingBody", { campus: account.campus })}
          </p>
          <button type="button" className="btn btn-blue" onClick={rematch}>
            {t("group.findNew")}
          </button>
        </section>

        <h2 className="section-title">{t("group.offersTitle")}</h2>
        <OffersCard />
      </>
    );
  }

  const members = group.members;

  return (
    <>
      <header className="screen-header">
        <h1>{text(group.name)}</h1>
        <p>
          {t("group.membersCount", {
            count: members.length + 1,
            campus: group.campus,
          })}
        </p>
      </header>

      {isQuiet ? (
        <section className="card card-stack">
          <h2 className="quest-title">{t("group.quietTitle")}</h2>
          <p className="note">{t("group.quietBody")}</p>
          <button type="button" className="btn btn-blue" onClick={rematch}>
            {t("group.findNew")}
          </button>
        </section>
      ) : null}

      <h2 className="section-title">{t("group.thisWeek", { week })}</h2>
      {quest ? (
        <QuestCard
          quest={quest}
          kicker={t("quest.group")}
          onRecord={noteActivity}
        />
      ) : null}

      <h2 className="section-title">{t("group.members")}</h2>
      <section className="card">
        <ul className="member-list">
          <li className="member">
            <span className="avatar" aria-hidden="true">
              {initials(account.displayName)}
            </span>
            <span>
              {account.displayName} ({t("group.you")})
            </span>
            <span
              className={`member-state ${
                quest && statusOf(quest.id) ? "joined" : ""
              }`}
            >
              {quest && statusOf(quest.id)
                ? t("group.joined")
                : t("group.notYet")}
            </span>
          </li>

          {members.map((member) => {
            const joined = quest ? hasJoined(member.id, quest.id) : false;
            const reported = reportOf(member.id);
            return (
              <li key={member.id} className="member member-column">
                <div className="member-row">
                  <span className="avatar" aria-hidden="true">
                    {initials(member.displayName)}
                  </span>
                  <span>
                    {member.displayName}
                    <span className="note"> {text(member.about)}</span>
                  </span>
                  <span className={`member-state ${joined ? "joined" : ""}`}>
                    {joined ? t("group.joined") : t("group.notYet")}
                  </span>
                </div>

                <div className="tag-row">
                  {interestLabels(member.interests, lang).map((label) => (
                    <span key={label} className="tag">
                      {label}
                    </span>
                  ))}
                </div>

                {reported ? (
                  <p className="note">
                    {t("group.reportSent", { name: member.displayName })}
                  </p>
                ) : reporting === member.id ? (
                  <div className="card-stack">
                    <label className="field">
                      <span>{t("group.reportTitle", { name: member.displayName })}</span>
                      <textarea
                        name="reason"
                        rows={3}
                        placeholder={t("group.reportWhy")}
                        value={reason}
                        onChange={(event) => setReason(event.target.value)}
                      />
                    </label>
                    <div className="quest-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-grow"
                        onClick={() => sendReport(member.id)}
                      >
                        {t("group.reportSend")}
                      </button>
                      <button
                        type="button"
                        className="btn btn-quiet"
                        onClick={() => setReporting(null)}
                      >
                        {t("common.cancel")}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="quest-actions">
                    <button
                      type="button"
                      className="btn btn-quiet btn-grow"
                      onClick={() => {
                        setReporting(member.id);
                        setReason("");
                      }}
                    >
                      {t("group.report")}
                    </button>
                    <button
                      type="button"
                      className="btn btn-quiet btn-grow"
                      onClick={() => block(member.id)}
                    >
                      {t("group.block")}
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <h2 className="section-title">{t("group.chat")}</h2>
      <section className="card card-stack">
        <p className="note">{t("group.chatIntro")}</p>
        {chatUrl && !editingChat ? (
          <>
            <a className="btn btn-blue" href={chatUrl} target="_blank" rel="noreferrer">
              {t("group.chatOpen")}
            </a>
            <button
              type="button"
              className="btn-link"
              onClick={() => {
                setChatDraft(chatUrl);
                setEditingChat(true);
              }}
            >
              {t("group.chatChange")}
            </button>
          </>
        ) : (
          <>
            <label className="field">
              <span>{t("group.chatLabel")}</span>
              <input
                type="url"
                name="chatUrl"
                inputMode="url"
                placeholder="https://"
                value={chatDraft}
                onChange={(event) => setChatDraft(event.target.value)}
              />
            </label>
            {chatError ? (
              <p className="form-error" role="alert">
                {t("group.chatInvalid")}
              </p>
            ) : null}
            <button type="button" className="btn btn-quiet" onClick={saveChat}>
              {t("group.chatSave")}
            </button>
          </>
        )}
      </section>

      <h2 className="section-title">{t("group.safety")}</h2>
      <section className="card card-stack">
        <p className="note">{t("group.safetyNote")}</p>

        {blocked.length > 0 ? (
          <ul className="member-list">
            {blocked.map((memberId) => {
              const name =
                allMembers.find((member) => member.id === memberId)
                  ?.displayName ?? memberId;
              return (
                <li key={memberId} className="member">
                  <span>{name}</span>
                  <span className="member-state">{t("group.blocked")}</span>
                  <button
                    type="button"
                    className="btn-link"
                    onClick={() => unblock(memberId)}
                  >
                    {t("group.unblock")}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}

        <button type="button" className="btn btn-quiet" onClick={handleLeave}>
          {t("group.leave")}
        </button>
      </section>

      <h2 className="section-title">{t("group.offersTitle")}</h2>
      <OffersCard />
    </>
  );
}
