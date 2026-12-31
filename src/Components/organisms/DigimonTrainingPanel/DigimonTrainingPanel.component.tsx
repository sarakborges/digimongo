import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useDigimonTrainingPanelData } from '@/Helpers/Systems/DigimonDetails'

import '@/Components/organisms/DigimonTrainingPanel/DigimonTrainingPanel.style.css'
import type { DigimonTrainingPanelProps } from '@/Components/organisms/DigimonTrainingPanel/DigimonTrainingPanel.type'
import { DigimonTrainingPanelAction } from '@/Components/Main/Game/DigimonTrainingPanelAction'
import { DigimonTrainingPanelHeader } from '@/Components/Main/Game/DigimonTrainingPanelHeader'
import { DigimonTrainingPanelResources } from '@/Components/Main/Game/DigimonTrainingPanelResources'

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
