import { getCurrentProfile } from "@/lib/data/profile";
import { listOabRegistrations } from "@/lib/data/oab";
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";

export default async function OnboardingPage() {
  const session = await getCurrentProfile();
  const oabRegistrations = await listOabRegistrations(session!.organization.id);

  return (
    <OnboardingWizard
      organization={session!.organization}
      profile={session!.profile}
      oabRegistrations={oabRegistrations}
    />
  );
}
