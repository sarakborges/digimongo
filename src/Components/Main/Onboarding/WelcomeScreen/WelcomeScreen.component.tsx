import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

import './WelcomeScreen.style.css'

type WelcomeScreenProps = {
  onCreateAccount: () => void
  onSignIn?: () => void
}

export const WelcomeScreen: FC<WelcomeScreenProps> = ({
  onCreateAccount,
  onSignIn
}) => (
  <section className="welcome-screen game-screen-surface">
    <div className="welcome-screen-atmosphere" aria-hidden="true" />

    <div className="welcome-screen-content">
      <h1 className="welcome-screen-title">
        {getTexts('ONBOARDING_WELCOME_TITLE')}
      </h1>

      <div className="welcome-screen-actions">
        {onSignIn && (
          <Button
            type="button"
            className="welcome-screen-sign-in"
            onClick={onSignIn}
          >
            {getTexts('ONBOARDING_SIGN_IN')}
          </Button>
        )}
        <Button
          type="button"
          className="welcome-screen-create-account"
          variant={onSignIn ? 'secondary' : 'primary'}
          onClick={onCreateAccount}
        >
          {getTexts('ONBOARDING_CREATE_ACCOUNT')}
        </Button>
      </div>
    </div>
  </section>
)
