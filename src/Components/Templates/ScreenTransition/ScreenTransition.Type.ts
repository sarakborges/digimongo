export type ScreenTransitionProps = {
  transitionKey: number
  onTransitionEnd: (transitionKey: number) => void
  blocksInteraction?: boolean
}
