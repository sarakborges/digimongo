export type GameTransitionLayerProps = {
  captureFlashVisible: boolean
  isSavingCapture: boolean
  screenTransitionKey: number
  levelUpLevel: number | null
  onCaptureFlashEnd: () => void
  onTransitionEnd: (transitionKey: number) => void
  onCloseLevelUp: () => void
}
