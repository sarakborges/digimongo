import type { FC } from 'react'
import { FaArrowLeft, FaChevronRight, FaDragon } from 'react-icons/fa6'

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
  <section className="main-menu-screen" aria-label="Main menu">
    <header className="main-menu-screen-header">
      <Button
        type="button"
        className="main-menu-screen-back"
        aria-label="Close menu and return to map"
        onClick={onClose}
      >
        <FaArrowLeft aria-hidden="true" />
      </Button>

      <h1 className="main-menu-screen-title">MENU</h1>
    </header>

    <div className="main-menu-screen-options">
      <button
        type="button"
        className="main-menu-screen-option"
        onClick={onOpenDigimons}
      >
        <span className="main-menu-screen-option-icon">
          <FaDragon aria-hidden="true" />
        </span>

        <span className="main-menu-screen-option-copy">
          <strong>DIGIMONS</strong>
          <span>View your captured Digimons</span>
        </span>

        <FaChevronRight
          className="main-menu-screen-option-chevron"
          aria-hidden="true"
        />
      </button>
    </div>
  </section>
)
