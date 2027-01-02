import { getTexts } from '@/Helpers/Language/Index'

import './WorkInProgress.Style.css'

export function WorkInProgress() {
  return <p className="work-in-progress">{getTexts('GAME_WORK_IN_PROGRESS')}</p>
}
