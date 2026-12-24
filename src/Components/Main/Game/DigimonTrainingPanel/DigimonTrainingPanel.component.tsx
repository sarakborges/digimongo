import type { FC } from 'react'

import { DigimonTrainingPanelAction } from '../DigimonTrainingPanelAction'
import { DigimonTrainingPanelHeader } from '../DigimonTrainingPanelHeader'
import { DigimonTrainingPanelResources } from '../DigimonTrainingPanelResources'
import { getDigimonTrainingPanelData } from './DigimonTrainingPanel.helper'
import type { DigimonTrainingPanelProps } from './DigimonTrainingPanel.type'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonTrainingPanel.style.css'

export const DigimonTrainingPanel: FC<DigimonTrainingPanelProps> = (props) => {
  const presentation = getDigimonTrainingPanelData(props)

  return (
    <section
      className="digimon-training-panel"
      aria-label={getTexts('DIGIMON_TRAINING_LABEL')}
    >
      <DigimonTrainingPanelHeader
        currentCp={presentation.currentCp}
        nextCp={presentation.nextCp}
      />
      <DigimonTrainingPanelResources
        speciesName={presentation.confirmationDetails.speciesName}
        energyValue={presentation.confirmationDetails.energyValue}
        energyRequired={presentation.confirmationDetails.energyRequired}
        energyAriaLabel={presentation.confirmationDetails.energyAriaLabel}
        energyInsufficient={presentation.confirmationDetails.energyInsufficient}
        speciesCodeValue={presentation.confirmationDetails.speciesCodeValue}
        speciesCodeRequired={
          presentation.confirmationDetails.speciesCodeRequired
        }
        speciesCodeAriaLabel={
          presentation.confirmationDetails.speciesCodeAriaLabel
        }
        speciesCodeInsufficient={
          presentation.confirmationDetails.speciesCodeInsufficient
        }
      />
      <DigimonTrainingPanelAction
        canTrain={presentation.canTrain}
        buttonLabel={presentation.buttonLabel}
        confirmationDetails={presentation.confirmationDetails}
        onTrain={props.onTrain}
      />
    </section>
  )
}
