import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaRegCircleQuestion } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './QuestsButton.style.css'

type QuestsButtonProps = {
  onClick: () => void
}

export const QuestsButton: FC<QuestsButtonProps> = ({ onClick }) => (
  <Button
    type="button"
    className="game-control-button quests-button"
    aria-label={getTexts('GAME_OPEN_QUESTS')}
    title={getTexts('GAME_OPEN_QUESTS')}
    onClick={(event) => {
      event.stopPropagation()
      onClick()
    }}
  >
    <FaRegCircleQuestion aria-hidden="true" />
  </Button>
)
