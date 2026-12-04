import { useState, type FC } from 'react'

import { IntroductionDialog } from '../IntroductionDialog'
import { PlayerNameModal } from '../PlayerNameModal'
import { WelcomeScreen } from '../WelcomeScreen'

import './Onboarding.style.css'

type OnboardingProps = {
  onProfileCreated: (name: string) => void
}

type OnboardingStage = 'welcome' | 'dialog'

export const Onboarding: FC<OnboardingProps> = ({ onProfileCreated }) => {
  const [stage, setStage] = useState<OnboardingStage>('welcome')
  const [nameModalVisible, setNameModalVisible] = useState(false)
  const [profileError, setProfileError] = useState('')

  function handleProfileSubmit(name: string) {
    try {
      onProfileCreated(name)
      setProfileError('')
      setNameModalVisible(false)
    } catch {
      setProfileError('Your profile could not be saved. Please try again.')
    }
  }

  return (
    <section className="onboarding">
      {stage === 'welcome' ? (
        <WelcomeScreen onCreateAccount={() => setStage('dialog')} />
      ) : (
        <IntroductionDialog onContinue={() => setNameModalVisible(true)} />
      )}

      {nameModalVisible && (
        <PlayerNameModal error={profileError} onSubmit={handleProfileSubmit} />
      )}
    </section>
  )
}
