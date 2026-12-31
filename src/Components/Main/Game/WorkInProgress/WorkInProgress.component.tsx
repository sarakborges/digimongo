import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/WorkInProgress/WorkInProgress.style.css'

export function WorkInProgress() {
  return <p className="work-in-progress">{getTexts('GAME_WORK_IN_PROGRESS')}</p>
}
