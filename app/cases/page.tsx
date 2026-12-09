import { redirect } from "next/navigation";

import { CaseCard } from "@/components/CaseCard";
import { Navbar } from "@/components/Navbar";
import { getStudentSession } from "@/lib/auth";
import { getStudentByRegisteredId } from "@/lib/game-service";
import { getStudentCasesProgressList } from "@/lib/level-service";

export const dynamic = "force-dynamic";

export default async function CasesPage() {
  const session = await getStudentSession();
  if (!session) redirect("/signup");

  const dbStudent = await getStudentByRegisteredId(session.registeredStudentId);
  if (!dbStudent) redirect("/signup");

  const cases = await getStudentCasesProgressList(dbStudent.id);

  return (
    <>
      <Navbar studentName={session.name} studentEmail={session.email} />
      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-amber-300">Choose a case</p>
          <h1 className="mt-4 font-serif text-4xl">Active Crime Scenes</h1>
          <p className="mt-4 text-slate-200">
            Each case is isolated. Complete each level to unlock the next case and climb the leaderboard.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {cases.map((item) => (
            <CaseCard key={item.slug} {...item} />
          ))}
        </div>
      </main>
    </>
  );
}
