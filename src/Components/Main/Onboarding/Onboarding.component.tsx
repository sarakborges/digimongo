import type { FC } from 'react'

import { ScreenTransition } from '../../Global/ScreenTransition'
import { IntroductionDialog } from './IntroductionDialog'
import { OnboardingFrame } from './OnboardingFrame'
import { PlayerNameModal } from './PlayerNameModal'

import { useOnboardingFlow } from '../../../Helpers/Systems/Onboarding'

type OnboardingProps = {
  onProfileCreated: (name: string) => void | Promise<void>
}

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
