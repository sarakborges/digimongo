import { FaBolt, FaMicrochip } from 'react-icons/fa6'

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
    <div className="digimon-training-panel-resources">
      <div className="digimon-training-panel-resource">
        <FaBolt aria-hidden="true" />
        <span>{getTexts('DIGITAL_ENERGY_LABEL')}</span>
        <strong className={energyClass} aria-label={energyAriaLabel}>
          {energyValue} / {energyRequired}
        </strong>
      </div>
      <div className="digimon-training-panel-resource">
        <FaMicrochip aria-hidden="true" />
        <span>
          {getTexts('DIGIMON_SPECIES_CODE_LABEL', {
            '{{NAME}}': speciesName.toUpperCase()
          })}
        </span>
        <strong className={speciesCodeClass} aria-label={speciesCodeAriaLabel}>
          {speciesCodeValue} / {speciesCodeRequired}
        </strong>
      </div>
    </div>
  )
}
