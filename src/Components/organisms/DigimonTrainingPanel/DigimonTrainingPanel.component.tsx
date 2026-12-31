import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useDigimonTrainingPanelData } from '@/Helpers/Systems/DigimonDetails/Index'

import '@/Components/organisms/DigimonTrainingPanel/DigimonTrainingPanel.style.css'
import type { DigimonTrainingPanelProps } from '@/Components/organisms/DigimonTrainingPanel/DigimonTrainingPanel.type'
import { DigimonTrainingPanelAction } from '@/Components/organisms/DigimonTrainingPanelAction'
import { DigimonTrainingPanelHeader } from '@/Components/molecules/DigimonTrainingPanelHeader'
import { DigimonTrainingPanelResources } from '@/Components/molecules/DigimonTrainingPanelResources'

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
