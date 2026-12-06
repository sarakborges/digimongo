import {
  type MutableRefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react'

import type { Coordinates, DigimonEncounter } from '../../../Types'
import {
  createPointCollection,
  getDistanceInMeters,
  reverseGeocodeCity
} from '../../Geo'
import { createTestEncounters } from '../../Spawns'
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '../../../Constants/Game.constants'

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

  const assignEncounterCity = useCallback(
    (center: Coordinates, encounters: DigimonEncounter[]) => {
      const encounterIds = new Set(encounters.map((encounter) => encounter.id))

      void reverseGeocodeCity(center).then((city) => {
        if (!city) {
          return
        }

        setTokens((currentTokens) =>
          currentTokens.map((token) =>
            encounterIds.has(token.id) ? { ...token, city } : token
          )
        )
      })
    },
    []
  )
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
    const initialTokens = createTestEncounters(
      position,
      tokenGenerationRef.current
    )

    setTokens(initialTokens)
    assignEncounterCity(position, initialTokens)
  }, [assignEncounterCity, position === null])

  useEffect(() => {
    tokensRef.current = nearbyTokens
    const map = mapRef.current

    if (!map || !mapReady || !position) {
      return
    }

    const tokenSource = map.getSource('spawn-tokens') as
      GeoJSONSource | undefined

    tokenSource?.setData(createPointCollection(nearbyTokens))
  }, [mapReady, nearbyTokens, position, tokensRef, mapRef])

  useEffect(() => {
    if (!position || tokens.length === 0 || nearbyTokens.length >= 4) {
      return
    }

    tokenGenerationRef.current += 1
    const newTokens = createTestEncounters(
      position,
      tokenGenerationRef.current
    )

    assignEncounterCity(position, newTokens)

    setTokens((currentTokens) => [
      ...currentTokens.filter(
        (token) =>
          getDistanceInMeters(position, token) <= SPAWN_RADIUS_METERS * 2
      ),
      ...newTokens
    ])
  }, [assignEncounterCity, nearbyTokens.length, position, tokens.length])

  const removeEncounter = useCallback(
    (encounterId: string) => {
      const remainingNearbyTokens = tokensRef.current.filter(
        (token) => token.id !== encounterId
      )
      tokensRef.current = remainingNearbyTokens

      const tokenSource = mapRef.current?.getSource('spawn-tokens') as
        GeoJSONSource | undefined
      tokenSource?.setData(createPointCollection(remainingNearbyTokens))

      setTokens((currentTokens) =>
        currentTokens.filter((token) => token.id !== encounterId)
      )
    },
    [mapRef, tokensRef]
  )

  return { nearbyTokens, removeEncounter }
}
