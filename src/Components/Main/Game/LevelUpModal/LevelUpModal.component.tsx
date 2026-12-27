import type { FC } from 'react'

import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'
import { Modal } from '@/DesignSystem/Modal'

import '@/Components/Main/Game/LevelUpModal/LevelUpModal.style.css'
import type { LevelUpModalProps } from '@/Components/Main/Game/LevelUpModal/LevelUpModal.type'

export const LevelUpModal: FC<LevelUpModalProps> = ({ level, onClose }) => (
  <Modal variant="level-up" label={getTexts('GAME_LEVEL_UP_TITLE')}>
    <div className="level-up-modal-content">
      <h1 className="level-up-modal-title" data-modal-slot="title">
        {getTexts('GAME_LEVEL_UP_TITLE')}
      </h1>
      <strong className="level-up-modal-level">{level}</strong>
      <div className="level-up-modal-close">
        <Button
          type="button"
          size="control"
          aria-label={getTexts('GAME_LEVEL_UP_CLOSE')}
          title={getTexts('GAME_LEVEL_UP_CLOSE')}
          onClick={onClose}
        >
          <FaXmark aria-hidden="true" />
        </Button>
      </div>
    </div>
  </Modal>
)
