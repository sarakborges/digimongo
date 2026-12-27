import { OnboardingFrame } from '@/Components/Main/Onboarding/OnboardingFrame'
import { WelcomeScreen } from '@/Components/Main/Onboarding/WelcomeScreen'
import type { PreAuthenticationOnboardingProps } from '@/Components/Main/Onboarding/PreAuthenticationOnboarding/PreAuthenticationOnboarding.type'

export function PreAuthenticationOnboarding({
  onComplete
}: PreAuthenticationOnboardingProps) {
  return (
    <OnboardingFrame>
      <WelcomeScreen
        onSignIn={() => onComplete('login')}
        onCreateAccount={() => onComplete('register')}
      />
    </OnboardingFrame>
  )
}
