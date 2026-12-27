import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/GameCp/GameCp.style.css'
import type { GameCpProps } from '@/Components/Main/Game/GameCp/GameCp.type'

export function GameCp({ value }: GameCpProps) {
  return (
    <span className="game-cp">
      {getTexts('DIGIMON_CP_LABEL')} {value ?? '—'}
    </span>
  )
}
