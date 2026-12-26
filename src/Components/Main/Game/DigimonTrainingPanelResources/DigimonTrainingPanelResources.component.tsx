import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { DigimonTrainingPanelResourcesProps } from './DigimonTrainingPanelResources.type'
import { FaBolt, FaGaugeHigh, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonTrainingPanelResources.style.css'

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
  return (
    <div className="digimon-training-panel-resources" role="list">
      {currentCp !== undefined && nextCp !== undefined && (
        <GameListItem variant="training-resource">
          <span className="game-list-item-leading">
            <FaGaugeHigh aria-hidden="true" />
          </span>
          <span className="game-list-item-copy">
            {getTexts('DIGIMON_TRAINING_CP_LABEL')}
          </span>
          <span className="game-list-item-trailing">
            <strong data-slot="resource-value">
              {currentCp ?? '—'} → {nextCp ?? '—'}
            </strong>
          </span>
        </GameListItem>
      )}
      <GameListItem variant="training-resource">
        <span className="game-list-item-leading">
          <FaBolt aria-hidden="true" />
        </span>
        <span className="game-list-item-copy">
          {getTexts('DIGITAL_ENERGY_LABEL')}
        </span>
        <span className="game-list-item-trailing">
          <strong
            data-slot="resource-value"
            data-insufficient={energyInsufficient ? 'true' : undefined}
            aria-label={energyAriaLabel}
          >
            {energyValue} / {energyRequired}
          </strong>
        </span>
      </GameListItem>
      <GameListItem variant="training-resource">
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
            data-slot="resource-value"
            data-insufficient={speciesCodeInsufficient ? 'true' : undefined}
            aria-label={speciesCodeAriaLabel}
          >
            {speciesCodeValue} / {speciesCodeRequired}
          </strong>
        </span>
      </GameListItem>
    </div>
  )
}
