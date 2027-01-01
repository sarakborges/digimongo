import { FaArrowRight } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import '@/Components/molecules/DigimonTrainingPanelHeader/DigimonTrainingPanelHeader.Style.css'
import type { DigimonTrainingPanelHeaderProps } from '@/Components/molecules/DigimonTrainingPanelHeader/DigimonTrainingPanelHeader.Type'

export function DigimonTrainingPanelHeader({
  currentCp,
  nextCp
}: DigimonTrainingPanelHeaderProps) {
  return (
    <header className="digimon-training-panel-header">
      <h2 className="digimon-details-screen-card-title">
        {getTexts('DIGIMON_TRAINING_LABEL')}
      </h2>
      <div className="digimon-training-panel-cp">
        <span data-slot="cp-label">
          {getTexts('DIGIMON_TRAINING_CP_LABEL')}
        </span>
        <strong data-slot="cp-values">
          {currentCp ?? '—'}
          <FaArrowRight data-slot="cp-arrow" aria-hidden="true" />
          {nextCp ?? '—'}
        </strong>
      </div>
    </header>
  )
}
