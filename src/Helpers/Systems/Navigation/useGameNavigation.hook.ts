import { useCallback, useState } from 'react'

import { useScreenTransition } from './useScreenTransition.hook'

type GameScreen =
  | 'map'
  | 'menu'
  | 'collection'
  | 'details'
  | 'profile'
  | 'inventory'
  | 'encyclopedia'
  | 'research'
  | 'quests'

type DetailsReturnDestination = 'map' | 'collection'

export function useGameNavigation() {
  const [activeGameScreen, setActiveGameScreen] = useState<GameScreen>('map')
  const [detailsReturnDestination, setDetailsReturnDestination] =
    useState<DetailsReturnDestination>('collection')
  const {
    transitionKey: screenTransitionKey,
    triggerTransition,
    completeTransition
  } = useScreenTransition()

  const transitionTo = useCallback(
    (screen: GameScreen) => {
      if (screen === 'menu' && screenTransitionKey > 0) return

      setActiveGameScreen(screen)
      triggerTransition()
    },
    [screenTransitionKey, triggerTransition]
  )

  const openDetails = useCallback(
    (destination: DetailsReturnDestination) => {
      setDetailsReturnDestination(destination)
      transitionTo('details')
    },
    [transitionTo]
  )

  const returnFromDetails = useCallback(
    () => transitionTo(detailsReturnDestination),
    [detailsReturnDestination, transitionTo]
  )

  const handleOpenMenu = useCallback(() => transitionTo('menu'), [transitionTo])
  const handleReturnToMap = useCallback(
    () => transitionTo('map'),
    [transitionTo]
  )
  const handleOpenProfile = useCallback(
    () => transitionTo('profile'),
    [transitionTo]
  )
  const handleOpenCollection = useCallback(
    () => transitionTo('collection'),
    [transitionTo]
  )
  const handleOpenInventory = useCallback(
    () => transitionTo('inventory'),
    [transitionTo]
  )
  const handleOpenEncyclopedia = useCallback(
    () => transitionTo('encyclopedia'),
    [transitionTo]
  )
  const handleOpenResearch = useCallback(
    () => transitionTo('research'),
    [transitionTo]
  )
  const handleOpenQuests = useCallback(
    () => transitionTo('quests'),
    [transitionTo]
  )

  const handleBackToMenu = handleOpenMenu

  return {
    activeGameScreen,
    screenTransitionKey,
    detailsReturnDestination,
    triggerTransition,
    transitionTo,
    openDetails,
    returnFromDetails,
    completeTransition,
    handleOpenMenu,
    handleReturnToMap,
    handleOpenProfile,
    handleOpenCollection,
    handleOpenInventory,
    handleOpenEncyclopedia,
    handleOpenResearch,
    handleOpenQuests,
    handleBackToMenu,
    handleCloseMenu: handleReturnToMap,
    handleCloseProfile: handleReturnToMap
  }
}
