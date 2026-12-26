import type { GameCpProps } from './GameCp.type'

import { getTexts } from '../../../../Helpers/Language'

import './GameCp.style.css'

export function GameCp({ value, variant }: GameCpProps) {
  return (
    <span className="game-cp" data-variant={variant ?? 'default'}>
      {getTexts('DIGIMON_CP_LABEL')} {value ?? '—'}
    </span>
  )
}
