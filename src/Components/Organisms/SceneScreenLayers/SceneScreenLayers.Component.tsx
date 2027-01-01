import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { MenuLayer } from '@/Components/Organisms/MenuLayer/Index'
import { DigimonCollectionScreen } from '@/Components/Pages/DigimonCollectionScreen/Index'
import { DigimonDetailsScreen } from '@/Components/Pages/DigimonDetailsScreen/Index'
import { ScreenTransition } from '@/Components/Templates/ScreenTransition/Index'


export function SceneScreenLayers() {
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  const screenTransitionKey = useGameNavigationStore(
    (state) => state.screenTransitionKey
  )
  const completeTransition = useGameNavigationStore(
    (state) => state.completeTransition
  )
  const selectedDigimonId = useDigimonCollectionStore(
    (state) => state.selectedDigimonId
  )

  return (
    <>
      <MenuLayer />
      {(activeGameScreen === 'collection' ||
        activeGameScreen === 'details') && <DigimonCollectionScreen />}
      {activeGameScreen === 'details' && selectedDigimonId && (
        <DigimonDetailsScreen />
      )}
      <ScreenTransition
        transitionKey={screenTransitionKey}
        onTransitionEnd={completeTransition}
      />
    </>
  )
}
