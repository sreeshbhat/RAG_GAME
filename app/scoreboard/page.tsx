import { Navbar } from "@/components/Navbar";
import { OverallLeaderboardTable, ScoreboardTable } from "@/components/ScoreboardTable";
import { hasAdminSession } from "@/lib/admin-auth";
import { getStudentSession } from "@/lib/auth";
import { getOverallLeaderboard, getScoreboard } from "@/lib/game-service";
import { maskEmail } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ScoreboardPage() {
  const [session, isAdmin, overallRows, levelRows] = await Promise.all([
    getStudentSession(),
    hasAdminSession(),
    getOverallLeaderboard(),
    getScoreboard(),
  ]);

  const sanitizedOverall = overallRows.map((row) => ({
    ...row,
    email: isAdmin ? row.email : maskEmail(row.email),
    phoneNumber: isAdmin ? row.phoneNumber : undefined,
  }));

  const sanitizedLevelRows = levelRows.map((row) => ({
    ...row,
    email: isAdmin ? row.email : maskEmail(row.email),
    phoneNumber: isAdmin ? row.phoneNumber : undefined,
  }));

  return (
    <>
      <Navbar
        isAdmin={isAdmin}
        studentName={session?.name}
        studentEmail={session?.email}
      />
      <main className="mx-auto max-w-7xl space-y-8 px-6 py-16">
        <OverallLeaderboardTable
          rows={sanitizedOverall}
          showContactDetails={isAdmin}
        />
        <ScoreboardTable
          rows={sanitizedLevelRows}
          showContactDetails={isAdmin}
        />
      </main>
    </>
  );
}
