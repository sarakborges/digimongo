import type { FC } from 'react'

import type { WelcomeScreenProps } from './WelcomeScreen.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { ScreenBackdrop } from '@/Components/Atoms/ScreenBackdrop/Index'
import { WelcomeScreenAtmosphere } from '@/Components/Atoms/WelcomeScreenAtmosphere/Index'

import './WelcomeScreen.Style.css'

export const WelcomeScreen: FC<WelcomeScreenProps> = ({
  onCreateAccount,
  onSignIn
}) => (
  <section className="welcome-screen">
    <ScreenBackdrop />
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
