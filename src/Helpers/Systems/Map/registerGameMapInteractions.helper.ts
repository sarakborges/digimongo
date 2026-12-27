import {
  loadDigimonTokenImages,
  registerMapDungeonClick,
  registerMapHoverInteractions,
  registerMapPointOfInterestClick
} from '../../Map'
import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.type'
import type { GameMapSessionResources } from './GameMapSessionResources.type'

export function registerGameMapInteractions(
  options: GameMapSessionInitializationOptions & GameMapSessionResources
) {
  const { map, mapBearingRotation, sessionState, poiMap } = options

  registerMapHoverInteractions({
    map,
    positionRef: options.positionRef,
    tokensRef: options.tokensRef,
    canInteract: options.canInteractWithWorld
  })

  registerMapPointOfInterestClick({
    map,
    positionRef: options.positionRef,
    isClickSuppressed: mapBearingRotation.isClickSuppressed,
    canInteract: options.canInteractWithWorld,
    onSelect: (point) => options.onPointOfInterestSelectRef.current(point)
  })

  registerMapDungeonClick({
    map,
    poiMap,
    isClickSuppressed: mapBearingRotation.isClickSuppressed,
    isDisposed: () => sessionState.isDisposed,
    positionRef: options.positionRef,
    canInteract: options.canInteractWithWorld,
    onSelect: (dungeon) => options.onDungeonSelectRef.current(dungeon)
  })

  void loadDigimonTokenImages({
    map,
    positionRef: options.positionRef,
    tokensRef: options.tokensRef,
    isDisposed: () => sessionState.isDisposed,
    isClickSuppressed: mapBearingRotation.isClickSuppressed,
    canInteract: options.canInteractWithWorld,
    onEncounterSelect: (encounter) =>
      options.onEncounterSelectRef.current(encounter)
  })
    .then(() => {
      if (!sessionState.isDisposed) options.setMapReady(true)
    })
    .catch((imageError: unknown) => {
      if (sessionState.isDisposed) return

      console.error('Could not load Digimon art.', imageError)
      options.setMapReady(true)
    })
}
