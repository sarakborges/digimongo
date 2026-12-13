import { OnboardingFrame } from '../OnboardingFrame'
import { WelcomeScreen } from '../WelcomeScreen'

import type { AuthenticationMode } from '../../../../Helpers/Authentication/authenticate.helper'

type PreAuthenticationOnboardingProps = {
  onComplete: (mode: AuthenticationMode) => void
}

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
