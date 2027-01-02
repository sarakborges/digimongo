import type { DigimonTrainingPanelResourcesProps } from './DigimonTrainingPanelResources.Type'
import { FaBolt, FaGaugeHigh, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language/Index'
import { useDigimonTrainingPanelData } from '@/Helpers/Systems/DigimonDetails/Index'

import { ListItem } from '@/DesignSystem/ListItem/Index'

import './DigimonTrainingPanelResources.Style.css'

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
  const resources = [
    ...(currentCp == null
      ? []
      : [
          {
            key: 'cp',
            icon: <FaGaugeHigh aria-hidden="true" />,
            label: getTexts('DIGIMON_TRAINING_CP_LABEL'),
            value: `${currentCp} → ${nextCp ?? '—'}`,
            ariaLabel: undefined,
            insufficient: false
          }
        ]),
    {
      key: 'energy',
      icon: <FaBolt aria-hidden="true" />,
      label: getTexts('DIGITAL_ENERGY_LABEL'),
      value: `${energyValue} / ${energyRequired}`,
      ariaLabel: energyAriaLabel,
      insufficient: energyInsufficient
    },
    {
      key: 'species-code',
      icon: <FaMicrochip aria-hidden="true" />,
      label: getTexts('DIGIMON_SPECIES_CODE_LABEL', {
        '{{NAME}}': speciesName
      }),
      value: `${speciesCodeValue} / ${speciesCodeRequired}`,
      ariaLabel: speciesCodeAriaLabel,
      insufficient: speciesCodeInsufficient
    }
  ]

  return (
    <div className="digimon-training-panel-resources" role="list">
      {resources.map((resource) => (
        <ListItem
          key={resource.key}
          density="compact"
          leading={resource.icon}
          content={
            <strong
              className="digimon-training-panel-resource-title"
              data-slot="title"
            >
              {resource.label}
            </strong>
          }
          trailing={
            <strong
              className="digimon-training-panel-resource-value"
              data-insufficient={
                resource.insufficient ? 'true' : undefined
              }
              aria-label={resource.ariaLabel}
            >
              {resource.value}
            </strong>
          }
        />
      ))}
    </div>
  )
}
