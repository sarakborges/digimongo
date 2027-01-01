import { FaBolt, FaGaugeHigh, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useDigimonTrainingPanelData } from '@/Helpers/Systems/DigimonDetails/Index'

import { GameListItem } from '@/DesignSystem/GameListItem'

import type { DigimonTrainingPanelResourcesProps } from '@/Components/molecules/DigimonTrainingPanelResources/DigimonTrainingPanelResources.Type'
import '@/Components/molecules/DigimonTrainingPanelResources/DigimonTrainingPanelResources.Style.css'

export function DigimonTrainingPanelResources({
  digimon
}: DigimonTrainingPanelResourcesProps) {
  const { confirmationDetails } = useDigimonTrainingPanelData(digimon)
  const {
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
  } = confirmationDetails

  return (
    <div className="digimon-training-panel-resources" role="list">
      {currentCp != null && (
        <GameListItem
          density="compact"
          leading={<FaGaugeHigh aria-hidden="true" />}
          content={
            <strong
              className="digimon-training-panel-resource-title"
              data-slot="title"
            >
              {getTexts('DIGIMON_TRAINING_CP_LABEL')}
            </strong>
          }
          trailing={
            <strong className="digimon-training-panel-resource-value">
              {currentCp} → {nextCp ?? '—'}
            </strong>
          }
        />
      )}
      <GameListItem
        density="compact"
        leading={<FaBolt aria-hidden="true" />}
        content={
          <strong
            className="digimon-training-panel-resource-title"
            data-slot="title"
          >
            {getTexts('DIGITAL_ENERGY_LABEL')}
          </strong>
        }
        trailing={
          <strong
            className="digimon-training-panel-resource-value"
            data-insufficient={energyInsufficient ? 'true' : undefined}
            aria-label={energyAriaLabel}
          >
            {energyValue} / {energyRequired}
          </strong>
        }
      />
      <GameListItem
        density="compact"
        leading={<FaMicrochip aria-hidden="true" />}
        content={
          <strong
            className="digimon-training-panel-resource-title"
            data-slot="title"
          >
            {getTexts('DIGIMON_SPECIES_CODE_LABEL', {
              '{{NAME}}': speciesName
            })}
          </strong>
        }
        trailing={
          <strong
            className="digimon-training-panel-resource-value"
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
