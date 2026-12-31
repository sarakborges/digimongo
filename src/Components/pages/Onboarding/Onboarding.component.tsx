import type { FC } from 'react'

import { useOnboardingFlow } from '@/Helpers/Systems/Onboarding'

import { ScreenTransition } from '@/Components/Global/ScreenTransition'
import { IntroductionDialog } from '@/Components/Main/Onboarding/IntroductionDialog'
import type { OnboardingProps } from '@/Components/pages/Onboarding/Onboarding.type'
import { OnboardingFrame } from '@/Components/Main/Onboarding/OnboardingFrame'
import { PlayerNameModal } from '@/Components/Main/Onboarding/PlayerNameModal'

export const Onboarding: FC<OnboardingProps> = ({ onProfileCreated }) => {
  const flow = useOnboardingFlow({ onProfileCreated })

  return (
    <OnboardingFrame>
      {!flow.nameModalVisible && (
        <IntroductionDialog
          speaker={{ name: 'GENNAI' }}
          onContinue={flow.handleContinueIntroduction}
        />
      )}
      {flow.nameModalVisible && (
        <PlayerNameModal
          error={flow.profileError}
          onSubmit={flow.handleProfileSubmit}
        />
      )}
      <ScreenTransition
        transitionKey={flow.screenTransitionKey}
        blocksInteraction
        onTransitionEnd={flow.handleScreenTransitionEnd}
      />
    </OnboardingFrame>
  )
}
