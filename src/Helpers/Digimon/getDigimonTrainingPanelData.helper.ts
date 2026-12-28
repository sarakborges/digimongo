import type { CapturedDigimon, DigimonSpecies } from '../../Types'
import type { DigimonTrainingConfirmationDetails } from '../../Types'
import { getTextLocale, getTexts } from '../Language'
import { getDigimonCp } from './getDigimonCp.helper'
import { getDigimonTrainingCost } from './getDigimonTrainingCost.helper'

import { DIGIMON_TRAINING_LEVEL_STEP } from '../../Constants/Progression.constants'

type GetDigimonTrainingPanelDataProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  digitalEnergy: number
  speciesCodeCount: number
}

export function getDigimonTrainingPanelData({
  digimon,
  species,
  digitalEnergy,
  speciesCodeCount
}: GetDigimonTrainingPanelDataProps) {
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
        ? getTexts('DIGIMO¶»§q«^