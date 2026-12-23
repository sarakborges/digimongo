import { Modal } from '../../../../DesignSystem/Modal'
import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonPattern
} from '../../../../Types'
import { DigimonEvolutionModalActions } from '../DigimonEvolutionModalActions'
import { DigimonEvolutionProgress } from '../DigimonEvolutionProgress'
import { DigimonEvolutionRequirementsList } from '../DigimonEvolutionRequirementsList'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import {
  useDigimonEvolutionComposition
} from '../../../../Helpers/DigimonEvolution/useDigimonEvolutionComposition.hook'
import { getTexts } from '../../../../Helpers/Language'

import './DigimonEvolutionModal.style.css'

type DigimonEvolutionModalProps = {
  open: boolean
  pattern: DigimonPattern
  resources: DigimonEvolutionResources
  onClose: () => void
  onConfirm: (composition: DigimonEvolutionSelection[]) => Promise<boolean>
}

export function DigimonEvolutionModal({
  open,
  pattern,
  resources,
  onClose,
  onConfirm
}: DigimonEvolutionModalProps) {
  const target = DIGIMON_SPECIES[pattern.targetSpeciesId]
  const evolution = useDigimonEvolutionComposition({
    pattern,
    resources,
    onConfirm,
    onComplete: onClose
  })

  if (!open || !target) return null
  const title = getTexts('DIGIMON_EVOLUTION_MODAL_TITLE', {
    '{{NAME}}': target.name
  })

  return (
    <Modal label={title}>
      <div className="digimon-evolution-modal">
        <h2>{title}</h2>
        <h3>{getTexts('DIGIMON_EVOLUTION_REQUIREMENTS')}</h3>
        <DigimonEvolutionRequirementsList
          requirements={pattern.requirements}
          resources={resources}
          selection={evolution.selection}
          disabled={evolution.isSaving}
          onQuantityChange={evolution.changeQuantity}
        />
        <DigimonEvolutionProgress progress={evolution.progress} />
        <DigimonEvolutionModalActions
          canConfirm={evolution.progress >= 100}
          isSaving={evolution.isSaving}
          hasError={evolution.hasError}
          onCancel={onClose}
          onConfirm={evolution.confirm}
        />
      </div>
    </Modal>
  )
}
