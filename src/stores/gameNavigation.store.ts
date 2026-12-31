import { create } from 'zustand'

import type {
  DetailsReturnDestination,
  GameNavigationStoreState
} from '@/stores/GameNavigationStore.type'

import type { GameScreen } from '@/Types'

const initialState = {
  activeGameScreen: 'map' as GameScreen,
  screenTransitionKey: 0,
  detailsReturnDestination: 'collection' as DetailsReturnDestination
}

export const useGameNavigationStore = create<GameNavigationStoreState>(
  (set, get) => {
    const transitionTo = (screen: GameScreen) =>
      set((state) => {
        if (screen === 'menu' && state.screenTransitionKey > 0) return state

        return {
          activeGameScreen: screen,
          screenTransitionKey: state.screenTransitionKey + 1
        }
      })
    const handleOpenMenu = () => transitionTo('menu')
    const handleReturnToMap = () => transitionTo('map')

    return {
      ...initialState,
      triggerTransition: () =>
        set((state) => ({
          screenTransitionKey: state.screenTransitionKey + 1
        })),
      transitionTo,
      openDetails: (destination) => {
        set({ detailsReturnDestination: destination })
        transitionTo('details')
      },
      returnFromDetails: () =>
        transitionTo(get().detailsReturnDestination),
      completeTransition: (key) =>
        set((state) =>
          state.screenTransitionKey === key ? { screenTransitionKey: 0 } : state
        ),
      handleOpenMenu,
      handleReturnToMap,
      handleOpenProfile: () => transitionTo('profile'),
      handleOpenCollection: () => transitionTo('collection'),
      handleOpenInventory: () => transitionTo('inventory'),
      handleOpenEncyclopedia: () => transitionTo('encyclopedia'),
      handleOpenResearch: () => transitionTo('research'),
      handleOpenQuests: () => transitionTo('quests'),
      handleBackToMenu: handleOpenMenu,
      handleCloseMenu: handleReturnToMap,
      handleCloseProfile: handleReturnToMap,
      reset: () => set(initialState)
    }
  }
)
