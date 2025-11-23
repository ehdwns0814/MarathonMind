import { OnboardingForm } from '@/components/onboarding-form';

export default function OnboardingPage() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-11rem)] items-center justify-center py-12">
      <div className="w-full max-w-2xl">
        <OnboardingForm />
      </div>
    </div>
  );
}
