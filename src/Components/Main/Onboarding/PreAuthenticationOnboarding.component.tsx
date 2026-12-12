import { useState } from 'react'

import { IntroductionDialog } from './IntroductionDialog'
import { WelcomeScreen } from './WelcomeScreen'

type PreAuthenticationOnboardingProps = {
  onComplete: () => void
}

export function PreAuthenticationOnboarding({
  onComplete
}: PreAuthenticationOnboardingProps) {
  const [showIntroduction, setShowIntroduction] = useState(false)

  return (
    <section className="onboarding">
      {showIntroduction ? (
        <IntroductionDialog
          speaker={{ name: 'GENNAI' }}
          onContinue={onComplete}
        />
      ) : (
        <WelcomeScreen onCreateAccount={() => setShowIntroduction(true)} />
      )}
    </section>
  )
}
