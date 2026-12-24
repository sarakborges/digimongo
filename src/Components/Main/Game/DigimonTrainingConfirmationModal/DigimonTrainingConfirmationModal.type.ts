export type DigimonTrainingConfirmationDetails = {
  speciesName: string
  currentCp: number | null
  nextCp: number | null
  energyValue: string
  energyRequired: string
  energyAriaLabel: string
  energyInsufficient: boolean
  speciesCodeValue: string
  speciesCodeRequired: string
  speciesCodeAriaLabel: string
  speciesCodeInsufficient: boolean
}

export type DigimonTrainingConfirmationModalProps =
  DigimonTrainingConfirmationDetails & {
    open: boolean
    onCancel: () => void
    onConfirm: () => void
  }
