import { getTexts } from '@/Helpers/Language'

import '@/Components/atoms/WorkInProgress/WorkInProgress.Style.css'

export function WorkInProgress() {
  return <p className="work-in-progress">{getTexts('GAME_WORK_IN_PROGRESS')}</p>
}
