import { type AnimationEvent, type FC, useState } from 'react'

import { IntroductionDialog } from './IntroductionDialog'
import { PlayerNameModal } from './PlayerNameModal'
import { WelcomeScreen } from './WelcomeScreen'

import { getTexts } from '../../../Helpers/Language'

import './Onboarding.style.css'

type OnboardingProps = {
  onProfileCreated: (name: string) => void
}

type OnboardingStage = 'welcome' | 'dialog'

export const Onboarding: FC<OnboardingProps> = ({ onProfileCreated }) => {
  const [stage, setStage] = useState<OnboardingStage>('welcome')
  const [nameModalVisible, setNameModalVisible] = useState(false)
  const [profileError, setProfileError] = useState('')
  const [screenTransitionVisible, setScreenTransitionVisible] = useState(false)
  const [pendingProfileName, setPendingProfileName] = useState<string | null>(
    null
  )

  function handleCreateAccount() {
    setStage('dialog')
    setScreenTransitionVisible(true)
  }

  function handleContinueIntroduction() {
    setNameModalVisible(true)
    setScreenTransitionVisible(true)
  }

  function handleProfileSubmit(name: string) {
    setProfileError('')
    setPendingProfileName(name)
    setScreenTransitionVisible(true)
  }

  function handleScreenTransitionEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) {
      return
    }

    setScreenTransitionVisible(false)

    if (pendingProfileName === null) {
      return
    }

    try {
      onProfileCreated(pendingProfileName)
      setProfileError('')
      setNameModalVisible(false)
    } catch {
      setProfileError(getTexts('ONBOARDING_PROFILE_SAVE_ERROR'))
    } finally {
      setPendingProfileName(null)
    }
  }

  return (
    <section className="onboarding">
      {stage === 'welcome' ? (
        <WelcomeScreen onCreateAccount={handleCreateAccount} />
      ) : (
        <IntroductionDialog
          speaker={{ name: 'GENNAI' }}
          onContinue={handleContinueIntroduction}
        />
      )}

      {nameModalVisible && (
        <PlayerNameModal error={profileError} onSubmit={handleProfileSubmit} />
      )}

      {screenTransitionVisible && (
        <div
          className="onboarding-transition"
          aria-hidden="true"
          onAnimationEnd={handleScreenTransitionEnd}
        />
      )}
    </section>
  )
}
