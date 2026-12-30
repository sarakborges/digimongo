import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonEvolutionProgress/DigimonEvolutionProgress.style.css'
import type { DigimonEvolutionProgressProps } from '@/Components/Main/Game/DigimonEvolutionProgress/DigimonEvolutionProgress.type'

export function DigimonEvolutionProgress({
  progress
}: DigimonEvolutionProgressProps) {
  const progressValue = Math.min(Math.max(progress, 0), 100)
  const label = getTexts('DIGIMON_EVOLUTION_PROGRESS', {
    '{{PERCENT}}': String(progressValue)
  })

  return (
    <div className="digimon-evolution-modal-progress">
      <div
        className="digimon-evolution-modal-progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressValue}
        aria-label={label}
      >
        <span data-slot="track-fill" style={{ width: progressValue + '%' }} />
      </div>
      <strong data-slot="progress-label">{label}</strong>
    </div>
  )
}
