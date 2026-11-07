import { BottomNav } from "@/components/BottomNav";
import { RequireAccount } from "@/components/RequireAccount";
import { GroupProvider } from "@/lib/group";
import { ProgressProvider } from "@/lib/progress";

/**
 * Shell around the app screens: one centered mobile column plus the bottom
 * navigation. Only verified students get past RequireAccount; the progress
 * provider holds level, XP and quest status, the group provider the group.
 */
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProgressProvider>
      <GroupProvider>
        <div className="app-shell">
          <main className="app-main">
            <RequireAccount>{children}</RequireAccount>
          </main>
          <BottomNav />
        </div>
      </GroupProvider>
    </ProgressProvider>
  );
}
