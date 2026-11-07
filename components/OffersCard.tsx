"use client";

import { useLang, useT } from "@/lib/i18n";
import { EXISTING_OFFERS } from "@/lib/support";

/**
 * The offers that already exist at TUM. Our concept says momenTUM points at
 * them instead of duplicating them - the student councils, TUMi and the
 * Global Office were doing this long before us.
 */
export function OffersCard() {
  const t = useT();
  const { text } = useLang();

  return (
    <section className="card card-stack">
      <p className="note">{t("group.offersBody")}</p>
      <ul className="contact-list">
        {EXISTING_OFFERS.map((offer) => (
          <li key={offer.name} className="contact">
            <strong>{offer.name}</strong>
            <span className="note">{text(offer.what)}</span>
            {offer.url ? (
              <a href={offer.url} target="_blank" rel="noreferrer">
                {offer.url}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
