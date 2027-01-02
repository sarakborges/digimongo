import type { DigimonEvolutionProgressProps } from './DigimonEvolutionProgress.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { ProgressBar } from '@/DesignSystem/ProgressBar/Index'

import './DigimonEvolutionProgress.Style.css'

export function DigimonEvolutionProgress({
  progress
}: DigimonEvolutionProgressProps) {
  const progressValue = Math.min(Math.max(progress, 0), 100)
  const label = getTexts('DIGIMON_EVOLUTION_PROGRESS', {
    '{{PERCENT}}': String(progressValue)
  })

  return (
    <div className="digimon-evolution-modal-progress">
      <ProgressBar
        className="digimon-evolution-modal-progress-track"
        label={label}
        value={progressValue}
        max={100}
        progress={progressValue / 100}
      />
      <strong data-slot="progress-label">{label}</strong>
    </div>
  )
}
