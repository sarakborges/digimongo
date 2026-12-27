import type { FC } from 'react'

import { FaExclamation } from 'react-icons/fa'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/QuestsButton/QuestsButton.style.css'
import type { QuestsButtonProps } from '@/Components/Main/Game/QuestsButton/QuestsButton.type'

export const QuestsButton: FC<QuestsButtonProps> = ({ onClick }) => (
  <div className="quests-button">
    <Button
      type="button"
      size="control"
      aria-label={getTexts('GAME_OPEN_QUESTS')}
      title={getTexts('GAME_OPEN_QUESTS')}
      onClick={(event) => {
        event.stopPropagation()
        onClick()
      }}
    >
      <FaExclamation aria-hidden="true" />
    </Button>
  </div>
)
