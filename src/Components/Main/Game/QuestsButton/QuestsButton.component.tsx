import { GameIconButton } from '../GameIconButton'
import type { QuestsButtonProps } from './QuestsButton.type'
import { FaExclamation } from 'react-icons/fa'

import { getTexts } from '../../../../Helpers/Language'

export function QuestsButton({ onClick }: QuestsButtonProps) {
  const label = getTexts('GAME_OPEN_QUESTS')

  return (
    <GameIconButton
      icon={<FaExclamation aria-hidden="true" />}
      ariaLabel={label}
      title={label}
      placement="quests"
      stopPropagation
      onClick={onClick}
    />
  )
}
