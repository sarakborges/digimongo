import type { FC } from 'react'

import type { OnboardingProps } from './Onboarding.Type'

import { useOnboardingFlow } from '@/Helpers/Systems/Onboarding/Index'

import { IntroductionDialog } from '@/Components/Organisms/IntroductionDialog/Index'
import { PlayerNameModal } from '@/Components/Organisms/PlayerNameModal/Index'
import { OnboardingFrame } from '@/Components/Templates/OnboardingFrame/Index'
import { ScreenTransition } from '@/Components/Templates/ScreenTransition/Index'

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
