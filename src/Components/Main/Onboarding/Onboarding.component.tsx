import type { FC } from 'react'

import { IntroductionDialog } from './IntroductionDialog'
import { PlayerNameModal } from './PlayerNameModal'
import { WelcomeScreen } from './WelcomeScreen'

import { useOnboardingFlow } from '../../../Helpers/Systems/Onboarding'

import './Onboarding.style.css'

type OnboardingProps = {
  onProfileCreated: (name: string) => void
}

export const Onboarding: FC<OnboardingProps> = ({ onProfileCreated }) => {
  const flow = useOnboardingFlow({ onProfileCreated })

  return (
    <section className="onboarding">
      {flow.stage === 'welcome' ? (
        <WelcomeScreen onCreateAccount={flow.handleCreateAccount} />
      ) : (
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
      {flow.screenTransitionKey > 0 && (
        <div
          key={flow.screenTransitionKey}
          className="onboarding-transition"
          aria-hidden="true"
          onAnimationEnd={(event) =>
            flow.handleScreenTransitionEnd(event, flow.screenTransitionKey)
          }
        />
      )}
    </section>
  )
}
