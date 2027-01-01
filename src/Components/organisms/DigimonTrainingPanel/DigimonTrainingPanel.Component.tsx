import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useDigimonTrainingPanelData } from '@/Helpers/Systems/DigimonDetails/Index'

import '@/Components/organisms/DigimonTrainingPanel/DigimonTrainingPanel.Style.css'
import type { DigimonTrainingPanelProps } from '@/Components/organisms/DigimonTrainingPanel/DigimonTrainingPanel.Type'
import { DigimonTrainingPanelAction } from '@/Components/organisms/DigimonTrainingPanelAction/Index'
import { DigimonTrainingPanelHeader } from '@/Components/molecules/DigimonTrainingPanelHeader/Index'
import { DigimonTrainingPanelResources } from '@/Components/molecules/DigimonTrainingPanelResources/Index'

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
