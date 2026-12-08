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
  const [screenTransitionKey, setScreenTransitionKey] = useState(0)
  const [pendingProfileName, setPendingProfileName] = useState<string | null>(
    null
  )

  function handleCreateAccount() {
    setStage('dialog')
    setScreenTransitionKey((current) => current + 1)
  }

  function handleContinueIntroduction() {
    setNameModalVisible(true)
    setScreenTransitionKey((current) => current + 1)
  }

  function handleProfileSubmit(name: string) {
    setProfileError('')
    setPendingProfileName(name)
    setScreenTransitionKey((current) => current + 1)
  }

  function handleScreenTransitionEnd(
    event: AnimationEvent<HTMLDivElement>,
    transitionKey: number
  ) {
    if (
      event.target !== event.currentTarget ||
      transitionKey !== screenTransitionKey
    ) {
      return
    }

    if (screenTransitionKey === 0) {
      return
    }

    setScreenTransitionKey(0)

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

      {screenTransitionKey > 0 && (
        <div
          key={screenTransitionKey}
          className="onboarding-transition"
          aria-hidden="true"
          onAnimationEnd={(event) =>
            handleScreenTransitionEnd(event, screenTransitionKey)
          }
        />
      )}
    </section>
  )
}
