import { redirect } from "next/navigation";

import { SignupForm } from "@/components/SignupForm";
import { getStudentSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function SignupPage() {
  const session = await getStudentSession();
  if (session) redirect("/cases");

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-16">
      <SignupForm />
    </main>
  );
}
