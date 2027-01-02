import type { FC } from 'react'

import type { DigimonTrainingPanelProps } from './DigimonTrainingPanel.Type'

import { getTexts } from '@/Helpers/Language/Index'
import { useDigimonTrainingPanelData } from '@/Helpers/Systems/DigimonDetails/Index'

import { DigimonTrainingPanelHeader } from '@/Components/Molecules/DigimonTrainingPanelHeader/Index'
import { DigimonTrainingPanelResources } from '@/Components/Molecules/DigimonTrainingPanelResources/Index'
import { DigimonTrainingPanelAction } from '@/Components/Organisms/DigimonTrainingPanelAction/Index'

import './DigimonTrainingPanel.Style.css'

export const DigimonTrainingPanel: FC<DigimonTrainingPanelProps> = ({
  digimon,
  onTrain
}) => {
  const presentation = useDigimonTrainingPanelData(digimon)

  return (
    <section
      className="digimon-training-panel"
      aria-label={getTexts('DIGIMON_TRAINING_LABEL')}
    >
      <DigimonTrainingPanelHeader
        currentCp={presentation.currentCp}
        nextCp={presentation.nextCp}
      />
      <DigimonTrainingPanelResources digimon={digimon} />
      <DigimonTrainingPanelAction
        digimon={digimon}
        canTrain={presentation.canTrain}
        buttonLabel={presentation.buttonLabel}
        onTrain={onTrain}
      />
    </section>
  )
}
