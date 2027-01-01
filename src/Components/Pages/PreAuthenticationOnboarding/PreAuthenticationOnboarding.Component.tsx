import type { PreAuthenticationOnboardingProps } from './PreAuthenticationOnboarding.Type'

import { WelcomeScreen } from '@/Components/Pages/WelcomeScreen/Index'
import { OnboardingFrame } from '@/Components/Templates/OnboardingFrame/Index'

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
