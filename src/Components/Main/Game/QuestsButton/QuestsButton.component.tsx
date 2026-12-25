import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaExclamation } from 'react-icons/fa'
import type { QuestsButtonProps } from './QuestsButton.type'

import { getTexts } from '../../../../Helpers/Language'

import './QuestsButton.style.css'

export const QuestsButton: FC<QuestsButtonProps> = ({ onClick }) => (
  <Button
    type="button"
    size="control"
    data-control="quests-toggle"
    aria-label={getTexts('GAME_OPEN_QUESTS')}
    title={getTexts('GAME_OPEN_QUESTS')}
    onClick={(event) => {
      event.stopPropagation()
      onClick()
    }}
  >
    <FaExclamation aria-hidden="true" />
  </Button>
)
