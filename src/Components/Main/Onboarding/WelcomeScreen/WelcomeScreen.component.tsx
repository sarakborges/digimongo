import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import './WelcomeScreen.style.css'

type WelcomeScreenProps = {
  onCreateAccount: () => void
}

export const WelcomeScreen: FC<WelcomeScreenProps> = ({ onCreateAccount }) => (
  <section className="welcome-screen">
    <div className="welcome-screen-atmosphere" aria-hidden="true" />

    <div className="welcome-screen-content">
      <h1 className="welcome-screen-title">WELCOME TO DIGIMON GO!</h1>

      <Button
        type="button"
        className="welcome-screen-create-account"
        onClick={onCreateAccount}
      >
        CREATE NEW ACCOUNT
      </Button>
    </div>
  </section>
)
