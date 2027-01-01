import { useGameNotificationsStore } from '@/Stores/GameNotifications.Store'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'
import { Modal } from '@/DesignSystem/Modal/Index'

import './LevelUpModal.Style.css'

export function LevelUpModal() {
  const level = useGameNotificationsStore((state) => state.levelUpLevel)
  const dismissLevelUp = useGameNotificationsStore(
    (state) => state.dismissLevelUp
  )

  if (level === null) return null

  return (
    <Modal variant="level-up" label={getTexts('GAME_LEVEL_UP_TITLE')}>
      <div className="level-up-modal-content">
        <div className="level-up-modal-summary">
          <h1 className="level-up-modal-title" data-modal-slot="title">
            {getTexts('GAME_LEVEL_UP_TITLE')}
          </h1>
          <strong className="level-up-modal-level">{level}</strong>
        </div>
        <Button
          type="button"
          size="control"
          aria-label={getTexts('GAME_LEVEL_UP_CLOSE')}
          title={getTexts('GAME_LEVEL_UP_CLOSE')}
          onClick={dismissLevelUp}
        >
          <FaXmark aria-hidden="true" />
        </Button>
      </div>
    </Modal>
  )
}
