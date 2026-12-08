import { FaArrowRight } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonTrainingPanelHeader.style.css'

type DigimonTrainingPanelHeaderProps = {
  currentCp: number | null
  nextCp: number | null
}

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
        <span>{getTexts('DIGIMON_TRAINING_CP_LABEL')}</span>
        <strong>
          {currentCp ?? '—'}
          <FaArrowRight aria-hidden="true" />
          {nextCp ?? '—'}
        </strong>
      </div>
    </header>
  )
}
