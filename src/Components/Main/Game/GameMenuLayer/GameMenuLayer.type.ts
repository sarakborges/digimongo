import type {
  GameMenuNavigationTarget,
  GameNotification,
  GameScreen
} from '../../../../Types'

export type MenuScreen = Exclude<
  GameScreen,
  'map' | 'collection' | 'details'
>

export type GameMenuLayerProps = {
  screen: MenuScreen | null
  onNavigate: (destination: GameMenuNavigationTarget) => void
  onLogout: () => void
  notifyGameEvent: (notification: GameNotification) => void
}
