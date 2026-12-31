import type { GameMenuNavigationTarget } from '../../../../Types'

export type MainMenuScreenProps = {
  onNavigate: (destination: GameMenuNavigationTarget) => void
  onLogout: () => void
}
