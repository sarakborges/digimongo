import { getTexts } from '../../../../Helpers/Language'

import './DigimonEvolutionProgress.style.css'

type DigimonEvolutionProgressProps = {
  progress: number
}

export function DigimonEvolutionProgress({
  progress
}: DigimonEvolutionProgressProps) {
  const progressValue = Math.min(Math.max(progress, 0), 100)
  const label = getTexts('DIGIMON_EVOLUTION_PROGRESS', {
    '{{PERCENT}}': String(progress)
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
        <span style={{ width: progressValue + '%' }} />
      </div>
      <strong>{label}</strong>
    </div>
  )
}
