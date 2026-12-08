import { FaBolt, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonTrainingPanelResources.style.css'

type DigimonTrainingPanelResourcesProps = {
  speciesName: string
  digitalEnergy: number
  energyRequired: string
  energyAriaLabel: string
  hasEnoughEnergy: boolean
  speciesCodeCount: number
  speciesCodeRequired: string
  speciesCodeAriaLabel: string
  hasEnoughSpeciesCode: boolean
}

export function DigimonTrainingPanelResources({
  speciesName,
  digitalEnergy,
  energyRequired,
  energyAriaLabel,
  hasEnoughEnergy,
  speciesCodeCount,
  speciesCodeRequired,
  speciesCodeAriaLabel,
  hasEnoughSpeciesCode
}: DigimonTrainingPanelResourcesProps) {
  const energyClass = hasEnoughEnergy
    ? ''
    : 'digimon-training-panel-resource-cost-insufficient'
  const speciesCodeClass = hasEnoughSpeciesCode
    ? ''
    : 'digimon-training-panel-resource-cost-insufficient'

  return (
    <div className="digimon-training-panel-resources">
      <div className="digimon-training-panel-resource">
        <FaBolt aria-hidden="true" />
        <span>{getTexts('DIGITAL_ENERGY_LABEL')}</span>
        <strong className={energyClass} aria-label={energyAriaLabel}>
          {digitalEnergy.toLocaleString()} / {energyRequired}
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
          {speciesCodeCount.toLocaleString()} / {speciesCodeRequired}
        </strong>
      </div>
    </div>
  )
}
