import type { CapturedDigimon } from '@/Types/Index'

export type DigimonTrainingConfirmationModalProps = {
  digimon: CapturedDigimon
  open: boolean
  onCancel: () => void
  onConfirm: () => void
}
