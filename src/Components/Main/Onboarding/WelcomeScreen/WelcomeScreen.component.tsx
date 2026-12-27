import type { FC } from 'react'

import { Button } from '@/DesignSystem/Button'
import { MainScreenBackdrop } from '@/Components/Main/MainScreenBackdrop'
import { WelcomeScreenAtmosphere } from '@/Components/Main/Onboarding/WelcomeScreenAtmosphere'
import type { WelcomeScreenProps } from '@/Components/Main/Onboarding/WelcomeScreen/WelcomeScreen.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Onboarding/WelcomeScreen/WelcomeScreen.style.css'

export const WelcomeScreen: FC<WelcomeScreenProps> = ({
  onCreateAccount,
  onSignIn
}) => (
  <section className="welcome-screen">
    <MainScreenBackdrop />
    <WelcomeScreenAtmosphere />

    <div className="welcome-screen-content">
      <h1 className="welcome-screen-title">
        {getTexts('ONBOARDING_WELCOME_TITLE')}
      </h1>

      <div className="welcome-screen-actions">
        {onSignIn && (
          <Button
            type="button"
            size="action-large"
            fullWidth
            onClick={onSignIn}
          >
            {getTexts('ONBOARDING_SIGN_IN')}
          </Button>
        )}
        <Button
          type="button"
          size="action-large"
          fullWidth
          variant={onSignIn ? 'secondary' : 'primary'}
          onClick={onCreateAccount}
        >
          {getTexts('ONBOARDING_CREATE_ACCOUNT')}
        </Button>
      </div>
    </div>
  </section>
)
