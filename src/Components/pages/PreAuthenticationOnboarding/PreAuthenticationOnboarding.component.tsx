import { OnboardingFrame } from '@/Components/templates/OnboardingFrame'
import type { PreAuthenticationOnboardingProps } from '@/Components/pages/PreAuthenticationOnboarding/PreAuthenticationOnboarding.type'
import { WelcomeScreen } from '@/Components/pages/WelcomeScreen'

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
