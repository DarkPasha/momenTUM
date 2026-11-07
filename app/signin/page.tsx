"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import {
  createVerificationCode,
  isTumEmail,
  normalizeEmail,
  useAuth,
} from "@/lib/auth";
import { useT } from "@/lib/i18n";

export default function SignInPage() {
  const router = useRouter();
  const t = useT();
  const { accountFor, signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [sentCode, setSentCode] = useState<string | null>(null);
  const [typedCode, setTypedCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  function requestCode(event: React.FormEvent) {
    event.preventDefault();
    if (!isTumEmail(email)) {
      setError(t("signin.badEmail"));
      return;
    }
    // Informed consent comes before anything is stored about a student.
    if (!consent) {
      setError(t("signin.consentMissing"));
      return;
    }
    setError(null);
    setSentCode(createVerificationCode());
  }

  function confirmCode(event: React.FormEvent) {
    event.preventDefault();
    if (typedCode.trim() !== sentCode) {
      setError(t("signin.badCode"));
      return;
    }
    setError(null);
    signIn(email);
    // Students who already have a profile go straight in, new ones set it up.
    router.replace(accountFor(email) ? "/today" : "/welcome");
  }

  return (
    <div className="auth-page">
      <header>
        <h1>momenTUM</h1>
        <p className="tagline">{t("signin.tagline")}</p>
        <LanguageSwitch />
      </header>

      {sentCode === null ? (
        <form className="card card-stack" onSubmit={requestCode}>
          <label className="field">
            <span>{t("signin.emailLabel")}</span>
            <input
              type="email"
              name="email"
              inputMode="email"
              autoComplete="email"
              placeholder="anna.mueller@tum.de"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <p className="note">{t("signin.domains")}</p>

          <label className="check">
            <input
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
            />
            <span>
              {t("signin.consent")}{" "}
              <Link href="/privacy">{t("signin.consentLink")}</Link>
            </span>
          </label>

          <button type="submit" className="btn btn-primary">
            {t("signin.sendCode")}
          </button>
        </form>
      ) : (
        <form className="card card-stack" onSubmit={confirmCode}>
          <p>{t("signin.sentTo", { email: normalizeEmail(email) })}</p>
          <p className="demo-code">
            {t("signin.demoCode", { code: sentCode })}
          </p>
          <label className="field">
            <span>{t("signin.codeLabel")}</span>
            <input
              type="text"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="123456"
              value={typedCode}
              onChange={(event) => setTypedCode(event.target.value)}
              required
            />
          </label>
          <button type="submit" className="btn btn-primary">
            {t("signin.confirm")}
          </button>
          <button
            type="button"
            className="btn-link"
            onClick={() => {
              setSentCode(null);
              setTypedCode("");
              setError(null);
            }}
          >
            {t("signin.otherAddress")}
          </button>
        </form>
      )}

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}

      <p className="note">
        <Link href="/">{t("signin.what")}</Link>
      </p>
    </div>
  );
}
