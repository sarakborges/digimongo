import { type AnimationEvent, useState } from 'react'

import { getTexts } from '../../../Helpers/Language'

type OnboardingStage = 'welcome' | 'dialog'

type UseOnboardingFlowProps = {
  onProfileCreated: (name: string) => void | Promise<void>
  startAtName?: boolean
}

export function useOnboardingFlow({
  onProfileCreated,
  startAtName = false
}: UseOnboardingFlowProps) {
  const [stage, setStage] = useState<OnboardingStage>(
    startAtName ? 'dialog' : 'welcome'
  )
  const [nameModalVisible, setNameModalVisible] = useState(startAtName)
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

  async function handleScreenTransitionEnd(
    event: AnimationEvent<HTMLDivElement>,
    transitionKey: number
  ) {
    if (
      event.target !== event.currentTarget ||
      transitionKey !== screenTransitionKey ||
      screenTransitionKey === 0
    ) {
      return
    }

    setScreenTransitionKey(0)

    if (pendingProfileName === null) return

    try {
      await onProfileCreated(pendingProfileName)
      setProfileError('')
      setNameModalVisible(false)
    } catch {
      setProfileError(getTexts('ONBOARDING_PROFILE_SAVE_ERROR'))
    } finally {
      setPendingProfileName(null)
    }
  }

  return {
    stage,
    nameModalVisible,
    profileError,
    screenTransitionKey,
    handleCreateAccount,
    handleContinueIntroduction,
    handleProfileSubmit,
    handleScreenTransitionEnd
  }
}
