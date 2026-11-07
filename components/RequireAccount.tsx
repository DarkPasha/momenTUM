"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { useHydrated } from "@/lib/storage";

/**
 * Keeps the app screens for verified students. Someone without an account is
 * sent to the sign-in page, someone who verified but never filled in the
 * profile goes to onboarding.
 */
export function RequireAccount({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const t = useT();
  const hydrated = useHydrated();
  const { account, sessionEmail } = useAuth();

  const target = account ? null : sessionEmail ? "/welcome" : "/signin";

  useEffect(() => {
    if (hydrated && target) router.replace(target);
  }, [hydrated, target, router]);

  // The first render has to match the prerendered HTML, which knows nothing
  // about the browser. We still render the screen (otherwise Next.js cannot
  // check the page for instant navigation) and only hide it until we know
  // whether this student is signed in.
  const waiting = !hydrated || target !== null;

  return (
    <>
      {waiting ? <p className="note">{t("common.loading")}</p> : null}
      <div className="gate" hidden={waiting}>
        {children}
      </div>
    </>
  );
}
