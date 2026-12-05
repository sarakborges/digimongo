import type { FC } from 'react'
import { FaArrowUp, FaBolt, FaMicrochip } from 'react-icons/fa6'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

import { DIGIMON_TRAINING_LEVEL_STEP } from '../../../../Constants/Progression.constants'

import {
  getDigimonCp,
  getDigimonTrainingCost
} from '../../../../Helpers/Digimon'
import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import { Button } from '../../../../DesignSystem/Button'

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
  const nextLevel = Math.min(
    currentLevel + DIGIMON_TRAINING_LEVEL_STEP,
    50
  )
  const trainingCost = getDigimonTrainingCost(currentLevel)
  const speciesName = species?.name ?? digimon.name
  const currentCp = getDigimonCp(species, digimon)
  const nextCp = getDigimonCp(species, {
    ...digimon,
    level: nextLevel
  })
  const canTrain =
    trainingCost !== null &&
    digitalEnergy >= trainingCost.digitalEnergy &&
    speciesCodeCount >= trainingCost.speciesCode
  const insufficientResourceMessage =
    trainingCost === null
      ? ''
      : digitalEnergy < trainingCost.digitalEnergy
        ? getTexts('DIGIMON_TRAINING_INSUFFICIENT_ENERGY')
        : speciesCodeCount < trainingCost.speciesCode
          ? getTexts('DIGIMON_TRAINING_INSUFFICIENT_CODE', {
              '{{NAME}}': speciesName.toUpperCase()
            })
          : ''
  const energyCostLabel = trainingCost
    ? getTexts('DIGIMON_TRAINING_ENERGY_COST', {
        '{{COUNT}}': String(trainingCost.digitalEnergy)
      })
    : ''
  const speciesCodeCostLabel = trainingCost
    ? getTexts(
        trainingCost.speciesCode === 1
          ? 'DIGIMON_TRAINING_CODE_COST_ONE'
          : 'DIGIMON_TRAINING_CODE_COST_MANY',
        {
          '{{COUNT}}': String(trainingCost.speciesCode),
          '{{NAME}}': speciesName.toUpperCase()
        }
      )
    : ''
  const numberFormatter = new Intl.NumberFormat(getTextLocale())

  return (
    <section
      className="digimon-training-panel"
      aria-label={getTexts('DIGIMON_TRAINING_LABEL')}
    >
      <header className="digimon-training-panel-header">
        <h2 className="digimon-details-screen-card-title">
          {getTexts('DIGIMON_TRAINING_LABEL')}
        </h2>
      </header>

      <div className="digimon-training-panel-resources">
        <div className="digimon-training-panel-resource">
          <FaBolt aria-hidden="true" />
          <span>{getTexts('DIGITAL_ENERGY_LABEL')}</span>
          <strong>{numberFormatter.format(digitalEnergy)}</strong>
        </div>

        <div className="digimon-training-panel-resource">
          <FaMicrochip aria-hidden="true" />
          <span>
            {getTexts('DIGIMON_SPECIES_CODE_LABEL', {
              '{{NAME}}': speciesName.toUpperCase()
            })}
          </span>
          <strong>{numberFormatter.format(speciesCodeCount)}</strong>
        </div>
      </div>

      <div className="digimon-training-panel-cp">
        <span>{getTexts('DIGIMON_TRAINING_CP_LABEL')}</span>
        <strong>
          {currentCp ?? '—'}
          <span aria-hidden="true">→</span>
          {trainingCost === null ? '—' : nextCp ?? '—'}
        </strong>
      </div>

      <Button
        type="button"
        className="digimon-training-panel-button"
        disabled={!canTrain}
        onClick={onTrain}
        aria-label={
          trainingCost === null
            ? getTexts('DIGIMON_TRAINING_MAX_LEVEL')
            : getTexts('DIGIMON_TRAINING_POWER_UP')
        }
      >
        <FaArrowUp aria-hidden="true" />
        <span className="digimon-training-panel-button-label">
          {trainingCost === null
            ? getTexts('DIGIMON_TRAINING_MAX_LEVEL')
            : getTexts('DIGIMON_TRAINING_POWER_UP')}
        </span>
        {trainingCost && (
          <span className="digimon-training-panel-button-cost">
            {energyCostLabel} + {speciesCodeCostLabel}
          </span>
        )}
      </Button>

      {insufficientResourceMessage && (
        <p className="digimon-training-panel-status" role="status">
          {insufficientResourceMessage}
        </p>
      )}
    </section>
  )
}
