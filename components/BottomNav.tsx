"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/i18n";
import type { StringKey } from "@/lib/i18n";

const ITEMS: { href: string; key: StringKey; icon: string }[] = [
  { href: "/today", key: "nav.today", icon: "☀" },
  { href: "/quests", key: "nav.quests", icon: "✦" },
  { href: "/group", key: "nav.group", icon: "◎" },
  { href: "/profile", key: "nav.profile", icon: "☺" },
];

export function BottomNav() {
  const pathname = usePathname();
  const t = useT();

  return (
    <nav className="bottom-nav" aria-label={t("nav.label")}>
      <div className="bottom-nav-inner">
        {ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="nav-item"
            aria-current={pathname === item.href ? "page" : undefined}
          >
            <span className="nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            {t(item.key)}
          </Link>
        ))}
      </div>
    </nav>
  );
}
