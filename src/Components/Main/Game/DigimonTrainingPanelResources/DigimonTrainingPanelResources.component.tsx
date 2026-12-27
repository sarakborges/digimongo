import { FaBolt, FaGaugeHigh, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { GameListItem } from '@/DesignSystem/GameListItem'

import '@/Components/Main/Game/DigimonTrainingPanelResources/DigimonTrainingPanelResources.style.css'
import type { DigimonTrainingPanelResourcesProps } from '@/Components/Main/Game/DigimonTrainingPanelResources/DigimonTrainingPanelResources.type'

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
        <GameListItem
          variant="training-resource"
          leading={<FaGaugeHigh aria-hidden="true" />}
          title={getTexts('DIGIMON_TRAINING_CP_LABEL')}
          trailing={
            <strong data-slot="resource-value">
              {currentCp} → {nextCp}
            </strong>
          }
        />
      )}
      <GameListItem
        variant="training-resource"
        leading={<FaBolt aria-hidden="true" />}
        title={getTexts('DIGITAL_ENERGY_LABEL')}
        trailing={
          <strong
            data-slot="resource-value"
            data-insufficient={energyInsufficient ? 'true' : undefined}
            aria-label={energyAriaLabel}
          >
            {energyValue} / {energyRequired}
          </strong>
        }
      />
      <GameListItem
        variant="training-resource"
        leading={<FaMicrochip aria-hidden="true" />}
        title={getTexts('DIGIMON_SPECIES_CODE_LABEL', {
          '{{NAME}}': speciesName
        })}
        trailing={
          <strong
            data-slot="resource-value"
            data-insufficient={speciesCodeInsufficient ? 'true' : undefined}
            aria-label={speciesCodeAriaLabel}
          >
            {speciesCodeValue} / {speciesCodeRequired}
          </strong>
        }
      />
    </div>
  )
}
