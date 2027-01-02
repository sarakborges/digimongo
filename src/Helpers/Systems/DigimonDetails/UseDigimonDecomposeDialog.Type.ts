export type DigimonDecomposeDialogState = {
  decomposeOpen: boolean
  openDecompose: () => void
  cancelDecompose: () => void
  confirmDecompose: () => Promise<void>
  retryDecompose: () => Promise<void>
  decomposeIsSaving: boolean
  decomposeHasError: boolean
}
