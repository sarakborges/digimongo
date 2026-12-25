import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

import type { WelcomeScreenProps } from './WelcomeScreen.type'

import './WelcomeScreen.style.css'

export const WelcomeScreen: FC<WelcomeScreenProps> = ({
  onCreateAccount,
  onSignIn
}) => (
  <section className="welcome-screen" data-surface="game">
    <div className="welcome-screen-atmosphere" aria-hidden="true" />

    <div className="welcome-screen-content">
      <h1 className="welcome-screen-title">
        {getTexts('ONBOARDING_WELCOME_TITLE')}
      </h1>

      <div className="welcome-screen-actions">
        {onSignIn && (
          <Button
            type="button"
            data-control="sign-in"
            onClick={onSignIn}
          >
            {getTexts('ONBOARDING_SIGN_IN')}
          </Button>
        )}
        <Button
          type="button"
          data-control="create-account"
          variant={onSignIn ? 'secondary' : 'primary'}
          onClick={onCreateAccount}
        >
          {getTexts('ONBOARDING_CREATE_ACCOUNT')}
        </Button>
      </div>
    </div>
  </section>
)
