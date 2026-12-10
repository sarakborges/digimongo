import type { MutableRefObject } from 'react'

import type { Coordinates, DigimonEncounter } from '../../Types'
import { loadMapImage } from './loadMapImage.helper'
import { registerSpawnTokenSelection } from './registerSpawnTokenSelection.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import {
  DIGIMON_FALLBACK_ARTWORK,
  DIGIMON_SPECIES
} from '../../Constants/Digimon.constants'
import {
  GAME_ZOOM,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM
} from '../../Constants/Game.constants'

const DIGIMON_MAP_SPRITE_PIXEL_RATIO = 3

type LoadDigimonTokenImagesOptions = {
  map: MapLibreMap
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  isDisposed: () => boolean
  consumeClickSuppression: () => boolean
  canInteract: () => boolean
  onEncounterSelect: (encounter: DigimonEncounter) => void
}

function addDigimonTokenArtLayer(map: MapLibreMap) {
  map.addLayer(
    {
      id: 'spawn-token-art',
      type: 'symbol',
      source: 'spawn-tokens',
      layout: {
        'icon-image': ['concat', 'digimon-token-', ['get', 'speciesId']],
        'icon-size': [
          'interpolate',
          ['linear'],
          ['zoom'],
          MAP_MIN_ZOOM,
          0.8,
          GAME_ZOOM,
          1,
          MAP_MAX_ZOOM,
          1.4
        ],
        'icon-anchor': 'center',
        'icon-allow-overlap': true,
        'icon-ignore-placement': true,
        'icon-padding': 0,
        'icon-rotation-alignment': 'viewport',
        'icon-pitch-alignment': 'viewport'
      },
      paint: {
        'icon-opacity': 1,
        'icon-opacity-transition': {
          duration: 200
        }
      }
    },
    'player-position-marker'
  )
}

export async function loadDigimonTokenImages({
  map,
  positionRef,
  tokensRef,
  isDisposed,
  consumeClickSuppression,
  canInteract,
  onEncounterSelect
}: LoadDigimonTokenImagesOptions) {
  const fallbackImage = await loadMapImage(DIGIMON_FALLBACK_ARTWORK)

  if (isDisposed() || !fallbackImage) {
    return false
  }

  map.addImage('digimon-token-fallback', fallbackImage, {
    pixelRatio: DIGIMON_MAP_SPRITE_PIXEL_RATIO
  })

  const speciesImages = await Promise.all(
    Object.values(DIGIMON_SPECIES).map(async (species) => ({
      speciesId: species.id,
      image: species.image ? await loadMapImage(species.image) : null
    }))
  )

  if (isDisposed()) {
    return false
  }

  speciesImages.forEach(({ speciesId, image }) => {
    map.addImage('digimon-token-' + speciesId, image ?? fallbackImage, {
      pixelRatio: DIGIMON_MAP_SPRITE_PIXEL_RATIO
    })
  })

  addDigimonTokenArtLayer(map)
  registerSpawnTokenSelection({
    map,
    positionRef,
    tokensRef,
    consumeClickSuppression,
    canInteract,
    onSelect: onEncounterSelect
  })

  for (const layerId of [
    'spawn-token-fallback-outline',
    'spawn-token-fallback-body',
    'spawn-token-fallback-core'
  ]) {
    map.setLayoutProperty(layerId, 'visibility', 'none')
  }

  return true
}
