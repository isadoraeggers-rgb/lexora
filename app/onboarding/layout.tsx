import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/data/profile";
import { Logo } from "@/components/brand/logo";

export default async function OnboardingLayout({ children }: { children: React.ReactNode }) {
  const session = await getCurrentProfile();

  if (!session) {
    redirect("/login");
  }

  if (session.organization.onboarding_completed_at) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="flex h-16 items-center px-6">
        <Logo />
      </header>
      <main className="flex flex-1 items-start justify-center px-4 pb-16 sm:items-center">
        <div className="w-full max-w-xl">{children}</div>
      </main>
    </div>
  );
}
