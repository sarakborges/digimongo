import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/GameWorkInProgress/GameWorkInProgress.style.css'

export function GameWorkInProgress() {
  return (
    <p className="game-work-in-progress">{getTexts('GAME_WORK_IN_PROGRESS')}</p>
  )
}
