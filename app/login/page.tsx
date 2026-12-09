import { redirect } from "next/navigation";

import { getStudentSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getStudentSession();
  if (session) redirect("/cases");

  redirect("/signup");
}
