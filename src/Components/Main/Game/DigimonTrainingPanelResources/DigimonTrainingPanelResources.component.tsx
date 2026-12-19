import { FaBolt, FaMicrochip } from 'react-icons/fa6'

import { GameListItem } from '../../../../DesignSystem/GameListItem'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonTrainingPanelResources.style.css'

type DigimonTrainingPanelResourcesProps = {
  speciesName: string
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
