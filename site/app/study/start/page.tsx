import { redirect } from "next/navigation";
import { getTrialAccess } from "@/lib/trial-access";
import { StartStudyShell } from "@/components/start-study-shell";

export const dynamic = "force-dynamic";
export default async function StartStudyPage() {
  const access = await getTrialAccess();
  if (access.state === "signed_out") redirect("/sign-up");
  if (access.state === "expired") redirect("/subscribe-required");
  return <StartStudyShell />;
}
