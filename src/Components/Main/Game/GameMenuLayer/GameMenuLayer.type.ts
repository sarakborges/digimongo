import type {
  DigimonSpecies,
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'

export type MenuScreen =
  'menu' | 'profile' | 'inventory' | 'encyclopedia' | 'research' | 'quests'

export type GameMenuLayerProps = {
  screen: MenuScreen | null
  speciesById: Record<string, DigimonSpecies>
  playerName: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
  showEncyclopediaIntroduction: boolean
  showResearchIntroduction: boolean
  showQuestsIntroduction: boolean
  onCloseMenu: () => void
  onLogout: () => void
  onOpenDigimons: () => void
  onOpenInventory: () => void
  onOpenEncyclopedia: () => void
  onOpenResearch: () => void
  onDismissEncyclopediaIntroduction: () => void
  onDismissResearchIntroduction: () => void
  onDismissQuestsIntroduction: () => void
  onRenamePlayerName: (name: string) => boolean | Promise<boolean>
  onToast: (message: string) => void
  onCloseProfile: () => void
  onBackToMenu: () => void
}
