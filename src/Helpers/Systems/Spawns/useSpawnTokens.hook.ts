import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject
} from 'react'

import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates, DigimonEncounter } from '../../../Types'

import { SPAWN_RADIUS_METERS } from '../../../Constants/Game.constants'
import {
  createPointCollection,
  createRandomEncounters,
  getDistanceInMeters
} from '../../Geo'

type UseSpawnTokensProps = {
  position: Coordinates | null
  mapRef: MutableRefObject<MapLibreMap | null>
  mapReady: boolean
  tokensRef: MutableRefObject<DigimonEncounter[]>
}

export function useSpawnTokens({
  position,
  mapRef,
  mapReady,
  tokensRef
}: UseSpawnTokensProps) {
  const tokenGenerationRef = useRef(0)
  const [tokens, setTokens] = useState<DigimonEncounter[]>([])
  const nearbyTokens = useMemo(
    () =>
      position
        ? tokens.filter(
            (token) =>
              getDistanceInMeters(position, token) <= SPAWN_RADIUS_METERS
          )
        : [],
    [position, tokens]
  )

  useEffect(() => {
    if (!position) {
      return
    }

    tokenGenerationRef.current = 0
    setTokens(createRandomEncounters(position, tokenGenerationRef.current))
  }, [position === null])

  useEffect(() => {
    tokensRef.current = nearbyTokens
    const map = mapRef.current

    if (!map || !mapReady || !position) {
      return
    }

    const tokenSource = map.getSource('spawn-tokens') as GeoJSONSource | undefined

    tokenSource?.setData(createPointCollection(nearbyTokens))
  }, [mapReady, nearbyTokens, position, tokensRef, mapRef])

  useEffect(() => {
    if (!position || tokens.length === 0 || nearbyTokens.length >= 4) {
      return
    }

    tokenGenerationRef.current += 1
    const newTokens = createRandomEncounters(
      position,
      tokenGenerationRef.current
    )

    setTokens((currentTokens) => [
      ...currentTokens.filter(
        (token) =>
          getDistanceInMeters(position, token) <= SPAWN_RADIUS_METERS * 2
      ),
      ...newTokens
    ])
  }, [nearbyTokens.length, position, tokens.length])

  const removeEncounter = useCallback(
    (encounterId: string) => {
      const remainingNearbyTokens = tokensRef.current.filter(
        (token) => token.id !== encounterId
      )
      tokensRef.current = remainingNearbyTokens

      const tokenSource = mapRef.current?.getSource('spawn-tokens') as
        | GeoJSONSource
        | undefined
      tokenSource?.setData(createPointCollection(remainingNearbyTokens))

      setTokens((currentTokens) =>
        currentTokens.filter((token) => token.id !== encounterId)
      )
    },
    [mapRef, tokensRef]
  )

  return { nearbyTokens, removeEncounter }
}
