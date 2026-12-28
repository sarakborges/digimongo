import { FaBolt, FaGaugeHigh, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useDigimonTrainingPanelData } from '@/Helpers/Systems/DigimonDetails'

import { GameListItem } from '@/DesignSystem/GameListItem'

import '@/Components/Main/Game/DigimonTrainingPanelResources/DigimonTrainingPanelResources.style.css'
import type { DigimonTrainingPanelResourcesProps } from '@/Components/Main/Game/DigimonTrainingPanelResources/DigimonTrainingPanelResources.type'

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
          variant="training-resource"
          leading={<FaGaugeHigh aria-hidden="true" />}
          title={getTexts('DIGIMON_TRAINING_CP_LABEL')}
          trailing={
            <strong data-slot="resource-value">
              {currentCp} â†’ {nextCp ?? 'â€”'}
            </strong>
          }
        />
      )}
      <GameListItem
        variant="training-resource"
        leading={<FaBolt aria-hidden="true" />}
        t¶»§q«^