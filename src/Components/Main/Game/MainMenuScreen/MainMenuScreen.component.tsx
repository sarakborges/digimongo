import type { FC } from 'react'
import { FaArrowLeft } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'

import './MainMenuScreen.style.css'

type MainMenuScreenProps = {
  onClose: () => void
  onOpenDigimons: () => void
}

export const MainMenuScreen: FC<MainMenuScreenProps> = ({
  onClose,
  onOpenDigimons
}) => (
  <section className="main-menu-screen" aria-label="Player options">
    <Button
      type="button"
      className="game-control-button game-back-button"
      aria-label="Close menu and return to map"
      title="Close menu"
      onClick={onClose}
    >
      <FaArrowLeft aria-hidden="true" />
    </Button>

    <header className="main-menu-screen-header">
      <h1 className="main-menu-screen-title">MENU</h1>
    </header>

    <div className="main-menu-screen-options">
      <button
        type="button"
        className="main-menu-screen-option"
        onClick={onOpenDigimons}
      >
        <span className="main-menu-screen-option-copy">
          <strong>DIGIMONS</strong>
          <span>View your captured Digimons</span>
        </span>
      </button>
    </div>
  </section>
)
