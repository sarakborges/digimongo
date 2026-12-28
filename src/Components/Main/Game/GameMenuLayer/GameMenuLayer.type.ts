import type { GameNotification } from '../../../../Types'

export type MenuScreen =
  | 'menu'
  | 'profile'
  | 'inventory'
  | 'encyclopedia'
  | 'research'
  | 'quests'

export type GameMenuLayerProps = {
  screen: MenuScreen | null
  onCloseMenu: () => void
  onLogout: () => void
  onOpenDigimons: () => void
  onOpenInventory: () => void
  onOpenEncyclopedia: () => void
  onOpenResearch: () => void
  notifyGameEvent: (notification: GameNotification) => void
  onCloseProfile: () => void
  onBackToMenu: () => void
}
