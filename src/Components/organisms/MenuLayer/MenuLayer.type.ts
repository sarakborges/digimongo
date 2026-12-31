import type { GameMenuNavigationTarget, GameScreen } from '@/Types'

export type MenuScreen = Exclude<
  GameScreen,
  'map' | 'collection' | 'details'
>

export type MenuLayerProps = {
  screen: MenuScreen | null
  onNavigate: (destination: GameMenuNavigationTarget) => void
  onLogout: () => void
}
