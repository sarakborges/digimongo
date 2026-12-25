import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonPattern
} from '../../../../Types'

export type DigimonEvolutionModalProps = {
  open: boolean
  pattern: DigimonPattern
  resources: DigimonEvolutionResources
  onClose: () => void
  onConfirm: (composition: DigimonEvolutionSelection[]) => Promise<boolean>
}
