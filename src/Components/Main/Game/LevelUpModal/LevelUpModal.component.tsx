import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { Modal } from '../../../../DesignSystem/Modal'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './LevelUpModal.style.css'

type LevelUpModalProps = {
  level: number
  onClose: () => void
}

export const LevelUpModal: FC<LevelUpModalProps> = ({ level, onClose }) => (
  <Modal
    className="level-up-modal"
    label={getTexts('GAME_LEVEL_UP_TITLE')}
  >
    <div className="level-up-modal-content">
      <h1 className="level-up-modal-title">
        {getTexts('GAME_LEVEL_UP_TITLE')}
      </h1>
      <strong className="level-up-modal-level">{level}</strong>
      <Button
        type="button"
        className="game-control-button level-up-modal-close"
        aria-label={getTexts('GAME_LEVEL_UP_CLOSE')}
        title={getTexts('GAME_LEVEL_UP_CLOSE')}
        onClick={onClose}
      >
        <FaXmark aria-hidden="true" />
      </Button>
    </div>
  </Modal>
)
