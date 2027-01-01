import type { FC } from 'react'

import { useOnboardingFlow } from '@/Helpers/Systems/Onboarding/Index'

import { ScreenTransition } from '@/Components/templates/ScreenTransition/Index'
import { IntroductionDialog } from '@/Components/organisms/IntroductionDialog/Index'
import type { OnboardingProps } from '@/Components/pages/Onboarding/Onboarding.Type'
import { OnboardingFrame } from '@/Components/templates/OnboardingFrame'
import { PlayerNameModal } from '@/Components/organisms/PlayerNameModal/Index'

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
