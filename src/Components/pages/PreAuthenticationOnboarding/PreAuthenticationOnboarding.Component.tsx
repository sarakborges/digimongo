import { OnboardingFrame } from '@/Components/templates/OnboardingFrame'
import type { PreAuthenticationOnboardingProps } from '@/Components/pages/PreAuthenticationOnboarding/PreAuthenticationOnboarding.Type'
import { WelcomeScreen } from '@/Components/pages/WelcomeScreen/Index'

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
