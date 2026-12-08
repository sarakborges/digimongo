import { useCallback, useState } from 'react'

type GameScreen =
  | 'map'
  | 'menu'
  | 'collection'
  | 'details'
  | 'profile'
  | 'encyclopedia'
  | 'research'
  | 'quests'

type DetailsReturnDestination = 'map' | 'collection'

export function useGameNavigation() {
  const [activeGameScreen, setActiveGameScreen] = useState<GameScreen>('map')
  const [screenTransitionKey, setScreenTransitionKey] = useState(0)
  const [detailsReturnDestination, setDetailsReturnDestination] =
    useState<DetailsReturnDestination>('collection')

  const triggerTransition = useCallback(() => {
    setScreenTransitionKey((value) => value + 1)
  }, [])

  const transitionTo = useCallback(
    (screen: GameScreen) => {
      if (screen === 'menu' && screenTransitionKey > 0) return

      setActiveGameScreen(screen)
      setScreenTransitionKey((value) => value + 1)
    },
    [screenTransitionKey]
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

  const completeTransition = useCallback((key: number) => {
    setScreenTransitionKey((value) => (value === key ? 0 : value))
  }, [])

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
    handleOpenEncyclopedia,
    handleOpenResearch,
    handleOpenQuests,
    handleBackToMenu,
    handleCloseMenu: handleReturnToMap,
    handleCloseProfile: handleReturnToMap
  }
}
