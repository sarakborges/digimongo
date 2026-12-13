import { useState } from 'react'

import { useScreenTransition } from '../Navigation'

import { getTexts } from '../../../Helpers/Language'

type UseOnboardingFlowProps = {
  onProfileCreated: (name: string) => void | Promise<void>
}

export function useOnboardingFlow({
  onProfileCreated
}: UseOnboardingFlowProps) {
  const [nameModalVisible, setNameModalVisible] = useState(false)
  const [profileError, setProfileError] = useState('')
  const [pendingProfileName, setPendingProfileName] = useState<string | null>(
    null
  )
  const {
    transitionKey: screenTransitionKey,
    triggerTransition,
    completeTransition
  } = useScreenTransition()

  function handleContinueIntroduction() {
    setNameModalVisible(true)
    triggerTransition()
  }

  function handleProfileSubmit(name: string) {
    setProfileError('')
    setPendingProfileName(name)
    triggerTransition()
  }

  async function handleScreenTransitionEnd(transitionKey: number) {
    if (transitionKey !== screenTransitionKey || screenTransitionKey === 0) {
      return
    }

    completeTransition(transitionKey)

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
    nameModalVisible,
    profileError,
    screenTransitionKey,
    handleContinueIntroduction,
    handleProfileSubmit,
    handleScreenTransitionEnd
  }
}
