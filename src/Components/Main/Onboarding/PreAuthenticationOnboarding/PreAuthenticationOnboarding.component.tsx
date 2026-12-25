import { OnboardingFrame } from '../OnboardingFrame'
import { WelcomeScreen } from '../WelcomeScreen'
import type { PreAuthenticationOnboardingProps } from './PreAuthenticationOnboarding.type'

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
