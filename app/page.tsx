"use client";

import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useT } from "@/lib/i18n";

/**
 * Public landing page. It explains the idea before anyone signs in, which is
 * why momenTUM is a website and not an app in a store: a link is enough.
 */
export default function LandingPage() {
  const t = useT();

  return (
    <div className="landing">
      <header>
        <h1>momenTUM</h1>
        <p className="tagline">{t("landing.tagline")}</p>
        <LanguageSwitch />
        <div className="landing-cta">
          <Link href="/signin" className="btn btn-primary">
            {t("landing.signIn")}
          </Link>
          <Link href="/today" className="btn btn-quiet">
            {t("landing.open")}
          </Link>
        </div>
        <p className="note" style={{ marginTop: 12 }}>
          {t("landing.onlyTum")}
        </p>
      </header>

      <section>
        <h2>{t("landing.problemTitle")}</h2>
        <ul>
          <li>{t("landing.problem1")}</li>
          <li>{t("landing.problem2")}</li>
          <li>{t("landing.problem3")}</li>
        </ul>
      </section>

      <section>
        <h2>{t("landing.howTitle")}</h2>
        <div className="landing-grid">
          <article className="card">
            <span className="quest-type group">{t("quest.group")}</span>
            <h3 className="quest-title" style={{ marginTop: 8 }}>
              {t("landing.groupTitle")}
            </h3>
            <p className="quest-tip">{t("landing.groupBody")}</p>
          </article>
          <article className="card">
            <span className="quest-type solo">{t("quest.solo")}</span>
            <h3 className="quest-title" style={{ marginTop: 8 }}>
              {t("landing.soloTitle")}
            </h3>
            <p className="quest-tip">{t("landing.soloBody")}</p>
          </article>
        </div>
      </section>

      <section>
        <h2>{t("landing.neverTitle")}</h2>
        <ul>
          <li>{t("landing.never1")}</li>
          <li>{t("landing.never2")}</li>
          <li>{t("landing.never3")}</li>
          <li>{t("landing.never4")}</li>
        </ul>
      </section>

      <footer className="landing-footer">
        {t("landing.footer")}{" "}
        <Link href="/privacy">{t("signin.consentLink")}</Link>
      </footer>
    </div>
  );
}
