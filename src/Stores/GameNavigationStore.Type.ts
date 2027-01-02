import type { GameScreen } from '@/Types/Index'

export type DetailsReturnDestination = 'map' | 'collection'

export type GameNavigationStoreState = {
  activeGameScreen: GameScreen
  screenTransitionKey: number
  detailsReturnDestination: DetailsReturnDestination
  triggerTransition: () => void
  transitionTo: (screen: GameScreen) => void
  openDetails: (destination: DetailsReturnDestination) => void
  returnFromDetails: () => void
  completeTransition: (key: number) => void
  handleOpenMenu: () => void
  handleReturnToMap: () => void
  handleOpenProfile: () => void
  handleOpenCollection: () => void
  handleOpenInventory: () => void
  handleOpenEncyclopedia: () => void
  handleOpenResearch: () => void
  handleOpenQuests: () => void
  handleBackToMenu: () => void
  handleCloseMenu: () => void
  handleCloseProfile: () => void
  reset: () => void
}
