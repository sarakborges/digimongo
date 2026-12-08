import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

import './WelcomeScreen.style.css'

type WelcomeScreenProps = {
  onCreateAccount: () => void
}

export const WelcomeScreen: FC<WelcomeScreenProps> = ({ onCreateAccount }) => (
  <section className="welcome-screen game-screen-surface">
    <div className="welcome-screen-atmosphere" aria-hidden="true" />

    <div className="welcome-screen-content">
      <h1 className="welcome-screen-title">
        {getTexts('ONBOARDING_WELCOME_TITLE')}
      </h1>

      <Button
        type="button"
        className="welcome-screen-create-account"
        onClick={onCreateAccount}
      >
        {getTexts('ONBOARDING_CREATE_ACCOUNT')}
      </Button>
    </div>
  </section>
)
