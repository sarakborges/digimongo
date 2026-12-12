import { useState } from 'react'

import { ScreenTransition } from '../../../Global/ScreenTransition'
import { IntroductionDialog } from '../IntroductionDialog'
import { OnboardingFrame } from '../OnboardingFrame'
import { WelcomeScreen } from '../WelcomeScreen'

import type { AuthenticationMode } from '../../../../Helpers/Authentication/authenticate.helper'
import { useScreenTransition } from '../../../../Helpers/Systems/Navigation'

type PreAuthenticationOnboardingProps = {
  onComplete: (mode: AuthenticationMode) => void
}

export function PreAuthenticationOnboarding({
  onComplete
}: PreAuthenticationOnboardingProps) {
  const [showIntroduction, setShowIntroduction] = useState(false)
  const [authenticationMode, setAuthenticationMode] =
    useState<AuthenticationMode>('login')
  const { transitionKey, triggerTransition, completeTransition } =
    useScreenTransition()

  function handleAuthenticationStart(mode: AuthenticationMode) {
    setAuthenticationMode(mode)
    setShowIntroduction(true)
    triggerTransition()
  }

  return (
    <OnboardingFrame>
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
      <ScreenTransition
        transitionKey={transitionKey}
        blocksInteraction
        onTransitionEnd={completeTransition}
      />
    </OnboardingFrame>
  )
}
