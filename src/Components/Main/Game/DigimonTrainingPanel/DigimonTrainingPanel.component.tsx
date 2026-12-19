import type { FC } from 'react'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { DigimonTrainingPanelAction } from '../DigimonTrainingPanelAction'
import { DigimonTrainingPanelHeader } from '../DigimonTrainingPanelHeader'
import { DigimonTrainingPanelResources } from '../DigimonTrainingPanelResources'

import { DIGIMON_TRAINING_LEVEL_STEP } from '../../../../Constants/Progression.constants'

import {
  getDigimonCp,
  getDigimonTrainingCost
} from '../../../../Helpers/Digimon'
import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import './DigimonTrainingPanel.style.css'

type DigimonTrainingPanelProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  digitalEnergy: number
  speciesCodeCount: number
  onTrain: () => Promise<boolean>
}

export const DigimonTrainingPanel: FC<DigimonTrainingPanelProps> = ({
  digimon,
  species,
  digitalEnergy,
  speciesCodeCount,
  onTrain
}) => {
  const currentLevel = digimon.level ?? 1
  const nextLevel = Math.min(currentLevel + DIGIMON_TRAINING_LEVEL_STEP, 50)
  const trainingCost = getDigimonTrainingCost(currentLevel)
  const speciesName = species?.name ?? digimon.name
  const currentCp = getDigimonCp(species, digimon)
  const nextCp =
    trainingCost === null
      ? null
      : getDigimonCp(species, { ...digimon, level: nextLevel })
  const hasEnoughEnergy =
    trainingCost !== null && digitalEnergy >= trainingCost.digitalEnergy
  const hasEnoughSpeciesCode =
    trainingCost !== null && speciesCodeCount >= trainingCost.speciesCode
  const canTrain = hasEnoughEnergy && hasEnoughSpeciesCode
  const buttonLabel =
    trainingCost === null
      ? getTexts('DIGIMON_TRAINING_MAX_LEVEL')
      : !canTrain
        ? getTexts('DIGIMON_TRAINING_INSUFFICIENT_RESOURCES')
        : getTexts('DIGIMON_TRAINING_POWER_UP')
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const energyRequired = trainingCost
    ? numberFormatter.format(trainingCost.digitalEnergy)
    : '—'
  const speciesCodeRequired = trainingCost
    ? numberFormatter.format(trainingCost.speciesCode)
    : '—'
  const energyAriaLabel = getTexts('DIGIMON_TRAINING_COST_VALUE_LABEL', {
    '{{REQUIRED}}': energyRequired,
    '{{AVAILABLE}}': numberFormatter.format(digitalEnergy)
  })
  const speciesCodeAriaLabel = getTexts('DIGIMON_TRAINING_COST_VALUE_LABEL', {
    '{{REQUIRED}}': speciesCodeRequired,
    '{{AVAILABLE}}': numberFormatter.format(speciesCodeCount)
  })
  const confirmationDetails = {
    speciesName,
    currentCp,
    nextCp,
    energyValue: numberFormatter.format(digitalEnergy),
    energyRequired,
    energyAriaLabel,
    energyInsufficient: trainingCost !== null && !hasEnoughEnergy,
    speciesCodeValue: numberFormatter.format(speciesCodeCount),
    speciesCodeRequired,
    speciesCodeAriaLabel,
    speciesCodeInsufficient: trainingCost !== null && !hasEnoughSpeciesCode
  }

  return (
    <section
      className="digimon-training-panel"
      aria-label={getTexts('DIGIMON_TRAINING_LABEL')}
    >
      <DigimonTrainingPanelHeader currentCp={currentCp} nextCp={nextCp} />
      <DigimonTrainingPanelResources
        speciesName={speciesName}
        energyValue={confirmationDetails.energyValue}
        energyRequired={energyRequired}
        energyAriaLabel={energyAriaLabel}
        energyInsufficient={confirmationDetails.energyInsufficient}
        speciesCodeValue={confirmationDetails.speciesCodeValue}
        speciesCodeRequired={speciesCodeRequired}
        speciesCodeAriaLabel={speciesCodeAriaLabel}
        speciesCodeInsufficient={confirmationDetails.speciesCodeInsufficient}
      />
      <DigimonTrainingPanelAction
        canTrain={canTrain}
        buttonLabel={buttonLabel}
        confirmationDetails={confirmationDetails}
        onTrain={onTrain}
      />
    </section>
  )
}
