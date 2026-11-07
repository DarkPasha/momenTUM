"use client";

import Link from "next/link";
import { SupportCard } from "@/components/SupportCard";
import { useT } from "@/lib/i18n";

/**
 * Reached from the quiet link on the Today screen ("Not feeling great
 * today?") and from the profile. momenTUM is not a health service, so the
 * only thing this page does is hand over to people who are trained for it.
 */
export default function SupportPage() {
  const t = useT();

  return (
    <>
      <header className="screen-header">
        <h1>{t("support.title")}</h1>
        <p>{t("support.alsoFine")}</p>
      </header>

      <SupportCard />

      <p className="note">
        <Link href="/today">{t("common.back")}</Link>
      </p>

      <p className="note">{t("common.studentProject")}</p>
    </>
  );
}
