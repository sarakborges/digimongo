import type { FC } from 'react'

import { DigimonTrainingPanelAction } from '@/Components/Main/Game/DigimonTrainingPanelAction'
import { DigimonTrainingPanelHeader } from '@/Components/Main/Game/DigimonTrainingPanelHeader'
import { DigimonTrainingPanelResources } from '@/Components/Main/Game/DigimonTrainingPanelResources'
import { getDigimonTrainingPanelData } from '@/Components/Main/Game/DigimonTrainingPanel/DigimonTrainingPanel.helper'
import type { DigimonTrainingPanelProps } from '@/Components/Main/Game/DigimonTrainingPanel/DigimonTrainingPanel.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonTrainingPanel/DigimonTrainingPanel.style.css'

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
