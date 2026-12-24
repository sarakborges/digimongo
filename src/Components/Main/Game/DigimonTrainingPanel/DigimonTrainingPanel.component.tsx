import type { FC } from 'react'

import type { DigimonTrainingPanelProps } from './DigimonTrainingPanel.type'
import { DigimonTrainingPanelAction } from '../DigimonTrainingPanelAction'
import { DigimonTrainingPanelHeader } from '../DigimonTrainingPanelHeader'
import { DigimonTrainingPanelResources } from '../DigimonTrainingPanelResources'

import { getDigimonTrainingPanelData } from './DigimonTrainingPanel.helper'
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
      <DigimonTrainingPanelResources {...presentation.confirmationDetails} />
      <DigimonTrainingPanelAction
        canTrain={presentation.canTrain}
        buttonLabel={presentation.buttonLabel}
        confirmationDetails={presentation.confirmationDetails}
        onTrain={props.onTrain}
      />
    </section>
  )
}
