import type { DigimonEvolutionModalProps } from './DigimonEvolutionModal.Type'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { useDigimonEvolutionComposition } from '@/Helpers/DigimonEvolution/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { Modal } from '@/DesignSystem/Modal/Index'

import { DigimonEvolutionModalActions } from '@/Components/Molecules/DigimonEvolutionModalActions/Index'
import { DigimonEvolutionProgress } from '@/Components/Molecules/DigimonEvolutionProgress/Index'
import { DigimonEvolutionRequirementsList } from '@/Components/Organisms/DigimonEvolutionRequirementsList/Index'

import './DigimonEvolutionModal.Style.css'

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
        <h2 data-slot="title" data-modal-slot="title">
          {title}
        </h2>
        <DigimonEvolutionRequirementsList
          requirements={pattern.requirements}
          resources={resources}
          selection={evolution.selection}
          atLimit={evolution.progress >= 100}
          onQuantityChange={
            evolution.isSaving ? undefined : evolution.changeQuantity
          }
        />
        <DigimonEvolutionProgress progress={evolution.progress} />
        <DigimonEvolutionModalActions
          canConfirm={evolution.canConfirm}
          isSaving={evolution.isSaving}
          hasError={evolution.hasError}
          onCancel={onClose}
          onConfirm={evolution.confirm}
        />
      </div>
    </Modal>
  )
}
