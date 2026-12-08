import { useCallback, useState } from 'react'

type GameScreen =
  'map' | 'menu' | 'collection' | 'details' | 'profile' | 'encyclopedia'

type DetailsReturnDestination = 'map' | 'collection'

export function useGameNavigation() {
  const [activeGameScreen, setActiveGameScreen] = useState<GameScreen>('map')
  const [screenTransitionKey, setScreenTransitionKey] = useState(0)
  const [detailsReturnDestination, setDetailsReturnDestination] =
    useState<DetailsReturnDestination>('collection')

  const triggerTransition = useCallback(() => {
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const transitionTo = useCallback((screen: GameScreen) => {
    setActiveGameScreen(screen)
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const openDetails = useCallback(
    (destination: DetailsReturnDestination) => {
      setDetailsReturnDestination(destination)
      transitionTo('details')
    },
    [transitionTo]
  )

  const returnFromDetails = useCallback(() => {
    transitionTo(detailsReturnDestination)
  }, [detailsReturnDestination, transitionTo])

  const completeTransition = useCallback((transitionKey: number) => {
    setScreenTransitionKey((current) =>
      current === transitionKey ? 0 : current
    )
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
    handleBackToMenu,
    handleCloseMenu: handleReturnToMap,
    handleCloseProfile: handleReturnToMap
  }
}
