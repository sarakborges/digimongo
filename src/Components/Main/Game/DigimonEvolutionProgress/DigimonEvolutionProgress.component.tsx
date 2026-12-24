import { GameProgressBar } from '../GameProgressBar'
import type { DigimonEvolutionProgressProps } from './DigimonEvolutionProgress.type'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonEvolutionProgress.style.css'

export function DigimonEvolutionProgress({
  progress
}: DigimonEvolutionProgressProps) {
  const progressValue = Math.min(Math.max(progress, 0), 100)
  const label = getTexts('DIGIMON_EVOLUTION_PROGRESS', {
    '{{PERCENT}}': String(progress)
  })

  return (
    <div className="digimon-evolution-modal-progress">
      <GameProgressBar
        value={progressValue}
        max={100}
        ariaLabel={label}
        variant="evolution"
      />
      <strong>{label}</strong>
    </div>
  )
}
