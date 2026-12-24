export type GameProgressBarVariant =
  'player-profile' | 'profile-level' | 'evolution' | 'iv'

export type GameProgressBarProps = {
  value: number
  max: number
  ariaLabel: string
  variant: GameProgressBarVariant
}
