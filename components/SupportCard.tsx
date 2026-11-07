"use client";

import { useLang, useT } from "@/lib/i18n";
import { COUNSELING } from "@/lib/support";

/**
 * Where to find real help. momenTUM is a student project and makes no
 * therapeutic claims, so this card is in the profile at all times and on its
 * own page, and it never asks anyone why they opened it.
 */
export function SupportCard() {
  const t = useT();
  const { text } = useLang();

  return (
    <section className="card card-stack">
      <p>{t("support.sub")}</p>
      <ul className="contact-list">
        {COUNSELING.map((contact) => (
          <li key={contact.name} className="contact">
            <strong>{contact.name}</strong>
            <span className="note">{text(contact.what)}</span>
            {contact.phone ? (
              <a className="contact-phone" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                {contact.phone}
              </a>
            ) : null}
            {contact.url ? (
              <a href={contact.url} target="_blank" rel="noreferrer">
                {contact.url}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="support-emergency">{t("support.emergency")}</p>
      <p className="note">{t("support.noPressure")}</p>
    </section>
  );
}
