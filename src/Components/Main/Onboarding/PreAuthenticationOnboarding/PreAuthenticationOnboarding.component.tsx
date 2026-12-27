import { OnboardingFrame } from '@/Components/Main/Onboarding/OnboardingFrame'
import type { PreAuthenticationOnboardingProps } from '@/Components/Main/Onboarding/PreAuthenticationOnboarding/PreAuthenticationOnboarding.type'
import { WelcomeScreen } from '@/Components/Main/Onboarding/WelcomeScreen'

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
