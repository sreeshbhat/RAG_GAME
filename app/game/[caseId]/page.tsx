import { notFound, redirect } from "next/navigation";

import { GameShell } from "@/components/GameShell";
import { Navbar } from "@/components/Navbar";
import { getStudentSession } from "@/lib/auth";
import { getCaseGameData, getStudentByRegisteredId } from "@/lib/game-service";
import { isCaseUnlockedForStudent } from "@/lib/level-service";

export const dynamic = "force-dynamic";

export default async function GamePage({
  params,
}: {
  params: Promise<{ caseId: string }>;
}) {
  const session = await getStudentSession();
  if (!session) redirect("/signup");

  const { caseId } = await params;
  const dbStudent = await getStudentByRegisteredId(session.registeredStudentId);
  if (!dbStudent) redirect("/signup");

  const caseData = await getCaseGameData(caseId, dbStudent.id);
  if (!caseData) notFound();

  const unlocked = await isCaseUnlockedForStudent(dbStudent.id, caseId);
  if (!unlocked) {
    redirect("/cases");
  }

  return (
    <>
      <Navbar studentName={session.name} studentEmail={session.email} />
      <main className="mx-auto max-w-[1600px] px-6 py-10">
        <GameShell caseData={caseData} />
      </main>
    </>
  );
}
