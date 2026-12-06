import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { FaArrowRight, FaArrowUp, FaBolt, FaMicrochip } from 'react-icons/fa6'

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
  const nextCp = getDigimonCp(species, {
    ...digimon,
    level: nextLevel
  })
  const hasEnoughEnergy =
    trainingCost !== null && digitalEnergy >= trainingCost.digitalEnergy
  const hasEnoughSpeciesCode =
    trainingCost !== null && speciesCodeCount >= trainingCost.speciesCode
  const canTrain = hasEnoughEnergy && hasEnoughSpeciesCode
  const buttonLabel =
    trainingCost === null
      ? getTexts('DIGIMON_TRAINING_MAX_LEVEL')
      : !hasEnoughEnergy
        ? getTexts('DIGIMON_TRAINING_INSUFFICIENT_ENERGY')
        : !hasEnoughSpeciesCode
          ? getTexts('DIGIMON_TRAINING_INSUFFICIENT_CODE', {
              '{{NAME}}': speciesName.toUpperCase()
            })
          : getTexts('DIGIMON_TRAINING_POWER_UP')
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const energyRequired = trainingCost
    ? numberFormatter.format(trainingCost.digitalEnergy)
    : '—'
  const speciesCodeRequired = trainingCost
    ? numberFormatter.format(trainingCost.speciesCode)
    : '—'
  const energyCostAriaLabel = getTexts('DIGIMON_TRAINING_COST_VALUE_LABEL', {
    '{{REQUIRED}}': energyRequired,
    '{{AVAILABLE}}': numberFormatter.format(digitalEnergy)
  })
  const speciesCodeCostAriaLabel = getTexts(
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
      <header className="digimon-training-panel-header">
        <h2 className="digimon-details-screen-card-title">
          {getTexts('DIGIMON_TRAINING_LABEL')}
        </h2>
                <div className="digimon-training-panel-cp">
                        <span>{getTexts('DIGIMON_TRAINING_CP_LABEL')}</span>
                        <strong>
                          {currentCp ?? '—'}
                          <FaArrowRight aria-hidden="true" />
                          {trainingCost === null ? '—' : (nextCp ?? '—')}
                        </strong>
                      </div>
      </header>

      <div className="digimon-training-panel-resources">
        <div className="digimon-training-panel-resource">
          <FaBolt aria-hidden="true" />
          <span>{getTexts('DIGITAL_ENERGY_LABEL')}</span>
          <strong
            className={
              trainingCost !== null && !hasEnoughEnergy
                ? 'digimon-training-panel-resource-cost-insufficient'
                : ''
            }
            aria-label={energyCostAriaLabel}
          >
            {numberFormatter.format(digitalEnergy)} / {energyRequired}
          </strong>
        </div>

        <div className="digimon-training-panel-resource">
          <FaMicrochip aria-hidden="true" />
          <span>
            {getTexts('DIGIMON_SPECIES_CODE_LABEL', {
              '{{NAME}}': speciesName.toUpperCase()
            })}
          </span>
          <strong
            className={
              trainingCost !== null && !hasEnoughSpeciesCode
                ? 'digimon-training-panel-resource-cost-insufficient'
                : ''
            }
            aria-label={speciesCodeCostAriaLabel}
          >
            {numberFormatter.format(speciesCodeCount)} / {speciesCodeRequired}
          </strong>
        </div>
      </div>

      <Button
        type="button"
        className="digimon-training-panel-button"
        disabled={!canTrain}
        onClick={onTrain}
        aria-label={buttonLabel}
      >
        {canTrain && <FaArrowUp aria-hidden="true" />}
        <span className="digimon-training-panel-button-label">
          {buttonLabel}
        </span>
      </Button>
    </section>
  )
}
