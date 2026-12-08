import type { FC } from 'react'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { DIGIMON_TRAINING_LEVEL_STEP } from '../../../../Constants/Progression.constants'
import {
  getDigimonCp,
  getDigimonTrainingCost
} from '../../../../Helpers/Digimon'
import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import { DigimonTrainingPanelAction } from '../DigimonTrainingPanelAction'
import { DigimonTrainingPanelHeader } from '../DigimonTrainingPanelHeader'
import { DigimonTrainingPanelResources } from '../DigimonTrainingPanelResources'

import './DigimonTrainingPanel.style.css'

type DigimonTrainingPanelProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  digitalEnergy: number
  speciesCodeCount: number
  onTrain: () => void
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
  const speciesCodeAriaLabel = getTexts(
    'DIGIMON_TRAINING_COST_VALUE_LABEL',
    {
      '{{REQUIRED}}': speciesCodeRequired,
      '{{AVAILABLE}}': numberFormatter.format(speciesCodeCount)
    }
  )

  return (
    <section
      className="digimon-training-panel"
      aria-label={getTexts('DIGIMON_TRAINING_LABEL')}
    >
      <DigimonTrainingPanelHeader
        currentCp={currentCp}
        nextCp={nextCp}
      />
      <DigimonTrainingPanelResources
        speciesName={speciesName}
        energyValue={numberFormatter.format(digitalEnergy)}
        energyRequired={energyRequired}
        energyAriaLabel={energyAriaLabel}
        energyInsufficient={trainingCost !== null && !hasEnoughEnergy}
        speciesCodeValue={numberFormatter.format(speciesCodeCount)}
        speciesCodeRequired={speciesCodeRequired}
        speciesCodeAriaLabel={speciesCodeAriaLabel}
        speciesCodeInsufficient={trainingCost !== null && !hasEnoughSpeciesCode}
      />
      <DigimonTrainingPanelAction
        canTrain={canTrain}
        buttonLabel={buttonLabel}
        onTrain={onTrain}
      />
    </section>
  )
}
