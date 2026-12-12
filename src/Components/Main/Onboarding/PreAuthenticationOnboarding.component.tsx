import { useState } from 'react'

import { IntroductionDialog } from './IntroductionDialog'
import { WelcomeScreen } from './WelcomeScreen'

import type { AuthenticationMode } from '../../../Helpers/Authentication/authenticate.helper'

import './Onboarding.style.css'

type PreAuthenticationOnboardingProps = {
  onComplete: (mode: AuthenticationMode) => void
}

export function PreAuthenticationOnboarding({
  onComplete
}: PreAuthenticationOnboardingProps) {
  const [showIntroduction, setShowIntroduction] = useState(false)
  const [authenticationMode, setAuthenticationMode] =
    useState<AuthenticationMode>('login')

  function handleAuthenticationStart(mode: AuthenticationMode) {
    setAuthenticationMode(mode)
    setShowIntroduction(true)
  }

  return (
    <section className="onboarding">
      {showIntroduction ? (
        <IntroductionDialog
          speaker={{ name: 'GENNAI' }}
          onContinue={() => onComplete(authenticationMode)}
        />
      ) : (
        <WelcomeScreen
          onSignIn={() => handleAuthenticationStart('login')}
          onCreateAccount={() => handleAuthenticationStart('register')}
        />
      )}
    </section>
  )
}
