"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { InterestPicker } from "@/components/InterestPicker";
import { useAuth } from "@/lib/auth";
import { CAMPUSES } from "@/lib/data";
import { LANGUAGES, useLang, useT } from "@/lib/i18n";
import { useHydrated } from "@/lib/storage";
import type { Campus, Lang } from "@/lib/types";

/**
 * Onboarding, shown once after a TUM address was verified. We ask for the
 * few things we need to put someone into a group - nothing more. It has to
 * stay short: two minutes is the budget we gave ourselves.
 */
export default function WelcomePage() {
  const router = useRouter();
  const t = useT();
  const { lang, setLang } = useLang();
  const hydrated = useHydrated();
  const { sessionEmail, account, register } = useAuth();

  const [displayName, setDisplayName] = useState("");
  const [campus, setCampus] = useState<Campus>("Garching");
  const [degreeProgram, setDegreeProgram] = useState("");
  const [language, setLanguage] = useState<Lang>(lang);
  const [interests, setInterests] = useState<string[]>([]);

  function toggleInterest(interestId: string) {
    setInterests(
      interests.includes(interestId)
        ? interests.filter((entry) => entry !== interestId)
        : [...interests, interestId],
    );
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!sessionEmail) return;
    register({
      email: sessionEmail,
      displayName: displayName.trim(),
      campus,
      degreeProgram: degreeProgram.trim(),
      interests,
      language,
      calmMode: false,
      openToBuddy: false,
    });
    router.replace("/today");
  }

  if (!hydrated) return null;

  // Nobody should land here without a verified address.
  if (!sessionEmail || account) {
    return (
      <div className="auth-page">
        <p className="card">
          {t("welcome.nothingHere")}{" "}
          <Link href={account ? "/today" : "/signin"}>
            {account ? t("welcome.openApp") : t("welcome.signIn")}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <header>
        <h1>{t("welcome.title")}</h1>
        <p className="tagline">{t("welcome.sub")}</p>
      </header>

      <form className="card card-stack" onSubmit={submit}>
        <label className="field">
          <span>{t("welcome.nameLabel")}</span>
          <input
            type="text"
            name="displayName"
            autoComplete="given-name"
            placeholder="Anna"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>{t("welcome.campusLabel")}</span>
          <select
            name="campus"
            value={campus}
            onChange={(event) => setCampus(event.target.value as Campus)}
          >
            {CAMPUSES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>{t("welcome.programLabel")}</span>
          <input
            type="text"
            name="degreeProgram"
            placeholder={t("welcome.programPlaceholder")}
            value={degreeProgram}
            onChange={(event) => setDegreeProgram(event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>{t("welcome.languageLabel")}</span>
          <select
            name="language"
            value={language}
            onChange={(event) => {
              const next = event.target.value as Lang;
              setLanguage(next);
              // Switch right away, so the rest of the form is readable.
              setLang(next);
            }}
          >
            {LANGUAGES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="field">
          <legend>{t("welcome.interestsLabel")}</legend>
          <InterestPicker selected={interests} onToggle={toggleInterest} />
          <p className="note">{t("welcome.interestsWhy")}</p>
        </fieldset>

        <button type="submit" className="btn btn-primary">
          {t("welcome.start")}
        </button>
      </form>

      <p className="note">{t("welcome.signedInAs", { email: sessionEmail })}</p>
    </div>
  );
}
