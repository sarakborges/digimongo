import { GameListItem } from '../../../../DesignSystem/GameListItem'
import { FaBolt, FaGaugeHigh, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonTrainingPanelResources.style.css'

type DigimonTrainingPanelResourcesProps = {
  speciesName: string
  currentCp?: number | null
  nextCp?: number | null
  energyValue: string
  energyRequired: string
  energyAriaLabel: string
  energyInsufficient: boolean
  speciesCodeValue: string
  speciesCodeRequired: string
  speciesCodeAriaLabel: string
  speciesCodeInsufficient: boolean
}

export function DigimonTrainingPanelResources({
  speciesName,
  currentCp,
  nextCp,
  energyValue,
  energyRequired,
  energyAriaLabel,
  energyInsufficient,
  speciesCodeValue,
  speciesCodeRequired,
  speciesCodeAriaLabel,
  speciesCodeInsufficient
}: DigimonTrainingPanelResourcesProps) {
  const energyClass = !energyInsufficient
    ? ''
    : 'digimon-training-panel-resource-cost-insufficient'
  const speciesCodeClass = !speciesCodeInsufficient
    ? ''
    : 'digimon-training-panel-resource-cost-insufficient'

  return (
    <div className="digimon-training-panel-resources" role="list">
      {currentCp !== undefined && nextCp !== undefined && (
        <GameListItem className="digimon-training-panel-resource">
          <span className="game-list-item-leading">
            <FaGaugeHigh aria-hidden="true" />
          </span>
          <span className="game-list-item-copy">
            {getTexts('DIGIMON_TRAINING_CP_LABEL')}
          </span>
          <span className="game-list-item-trailing">
            <strong>
              {currentCp ?? '—'} → {nextCp ?? '—'}
            </strong>
          </span>
        </GameListItem>
      )}
      <GameListItem className="digimon-training-panel-resource">
        <span className="game-list-item-leading">
          <FaBolt aria-hidden="true" />
        </span>
        <span className="game-list-item-copy">
          {getTexts('DIGITAL_ENERGY_LABEL')}
        </span>
        <span className="game-list-item-trailing">
          <strong className={energyClass} aria-label={energyAriaLabel}>
            {energyValue} / {energyRequired}
          </strong>
        </span>
      </GameListItem>
      <GameListItem className="digimon-training-panel-resource">
        <span className="game-list-item-leading">
          <FaMicrochip aria-hidden="true" />
        </span>
        <span className="game-list-item-copy">
          {getTexts('DIGIMON_SPECIES_CODE_LABEL', {
            '{{NAME}}': speciesName
          })}
        </span>
        <span className="game-list-item-trailing">
          <strong
            className={speciesCodeClass}
            aria-label={speciesCodeAriaLabel}
          >
            {speciesCodeValue} / {speciesCodeRequired}
          </strong>
        </span>
      </GameListItem>
    </div>
  )
}
