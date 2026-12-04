import type { FC } from 'react'

import { Button } from '../DesignSystem/Button'

import './WelcomeScreen.style.css'

type WelcomeScreenProps = {
  onCreateAccount: () => void
}

export const WelcomeScreen: FC<WelcomeScreenProps> = ({ onCreateAccount }) => (
  <section className="welcome-screen">
    <div className="welcome-screen__atmosphere" aria-hidden="true" />

    <div className="welcome-screen__content">
      <p className="welcome-screen__eyebrow">A new connection is waiting</p>
      <h1 className="welcome-screen__title">WELCOME TO DIGIMON GO!</h1>
      <p className="welcome-screen__description">
        Explore the Digital World around you.
      </p>

      <Button
        type="button"
        className="welcome-screen__create-account"
        onClick={onCreateAccount}
      >
        CREATE NEW ACCOUNT
      </Button>
    </div>
  </section>
)
