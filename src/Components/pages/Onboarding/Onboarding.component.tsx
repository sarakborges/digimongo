import type { FC } from 'react'

import { useOnboardingFlow } from '@/Helpers/Systems/Onboarding'

import { ScreenTransition } from '@/Components/Global/ScreenTransition'
import { IntroductionDialog } from '@/Components/organisms/IntroductionDialog'
import type { OnboardingProps } from '@/Components/pages/Onboarding.type'
import { OnboardingFrame } from '@/Components/pages/OnboardingFrame'
import { PlayerNameModal } from '@/Components/organisms/PlayerNameModal'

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
