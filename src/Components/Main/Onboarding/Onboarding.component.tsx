import type { FC } from 'react'

import { ScreenTransition } from '../../Global/ScreenTransition'
import { IntroductionDialog } from './IntroductionDialog'
import { OnboardingFrame } from './OnboardingFrame'
import { PlayerNameModal } from './PlayerNameModal'
import { WelcomeScreen } from './WelcomeScreen'

import { useOnboardingFlow } from '../../../Helpers/Systems/Onboarding'

type OnboardingProps = {
  onProfileCreated: (name: string) => void | Promise<void>
  startAtName?: boolean
}

export const Onboarding: FC<OnboardingProps> = ({
  onProfileCreated,
  startAtName = false
}) => {
  const flow = useOnboardingFlow({ onProfileCreated, startAtName })

  return (
    <OnboardingFrame>
      {!flow.nameModalVisible &&
        (flow.stage === 'welcome' ? (
          <WelcomeScreen onCreateAccount={flow.handleCreateAccount} />
        ) : (
          <IntroductionDialog
            speaker={{ name: 'GENNAI' }}
            onContinue={flow.handleContinueIntroduction}
          />
        ))}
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
