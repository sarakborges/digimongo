import type { CapturedDigimon } from '../../../../Types'

export type DigimonTrainingConfirmationModalProps = {
  digimon: CapturedDigimon
  open: boolean
  onCancel: () => void
  onConfirm: () => void
}
