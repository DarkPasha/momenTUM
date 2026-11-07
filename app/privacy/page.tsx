"use client";

import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useT } from "@/lib/i18n";

/**
 * The privacy notice. Students read this before they sign in - the tick box
 * on the sign-in page points here, and nothing is stored until it is ticked.
 */
export default function PrivacyPage() {
  const t = useT();

  return (
    <div className="landing">
      <header>
        <h1>{t("privacy.title")}</h1>
        <p className="tagline">{t("privacy.intro")}</p>
        <LanguageSwitch />
      </header>

      <section>
        <h2>{t("privacy.storedTitle")}</h2>
        <ul>
          <li>{t("privacy.stored1")}</li>
          <li>{t("privacy.stored2")}</li>
          <li>{t("privacy.stored3")}</li>
        </ul>
      </section>

      <section>
        <h2>{t("privacy.neverTitle")}</h2>
        <ul>
          <li>{t("privacy.never1")}</li>
          <li>{t("privacy.never2")}</li>
          <li>{t("privacy.never3")}</li>
        </ul>
      </section>

      <section>
        <h2>{t("privacy.whereTitle")}</h2>
        <p>{t("privacy.whereBody")}</p>
      </section>

      <section>
        <h2>{t("privacy.rightsTitle")}</h2>
        <p>{t("privacy.rightsBody")}</p>
      </section>

      <section>
        <h2>{t("privacy.helpTitle")}</h2>
        <p>{t("privacy.helpBody")}</p>
      </section>

      <section>
        <h2>{t("privacy.contactTitle")}</h2>
        <p>{t("privacy.contactBody")}</p>
      </section>

      <footer className="landing-footer">
        {t("landing.footer")} <Link href="/signin">{t("welcome.signIn")}</Link>
      </footer>
    </div>
  );
}
