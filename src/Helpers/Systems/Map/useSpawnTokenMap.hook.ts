import { type MutableRefObject, useEffect, useRef } from 'react'

import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import type { DigimonEncounter } from '../../../Types'
import { createPointCollection } from '../../Geo'

const SPAWN_TOKEN_VISIBILITY_TRANSITION_MS = 200

type UseSpawnTokenMapProps = {
  tokens: DigimonEncounter[]
  mapRef: MutableRefObject<MapLibreMap | null>
  mapReady: boolean
  tokensRef: MutableRefObject<DigimonEncounter[]>
}

export function useSpawnTokenMap({
  tokens,
  mapRef,
  mapReady,
  tokensRef
}: UseSpawnTokenMapProps) {
  const displayedTokenSignatureRef = useRef<string | null>(null)
  const displayedTokenMapRef = useRef<MapLibreMap | null>(null)
  const tokenUpdateTimeoutRef = useRef<number | null>(null)
  const tokenAnimationRevisionRef = useRef(0)

  useEffect(() => {
    tokensRef.current = tokens

    const map = mapRef.current

    if (!map || !mapReady) {
      return
    }

    if (displayedTokenMapRef.current !== map) {
      displayedTokenMapRef.current = map
      displayedTokenSignatureRef.current = null
      tokenAnimationRevisionRef.current += 1

      if (tokenUpdateTimeoutRef.current !== null) {
        window.clearTimeout(tokenUpdateTimeoutRef.current)
        tokenUpdateTimeoutRef.current = null
      }
    }

    const tokenSignature = tokens
      .map(
        ({ id, speciesId, level, latitude, longitude }) =>
          `${id}:${speciesId}:${level}:${latitude}:${longitude}`
      )
      .sort()
      .join('|')

    if (tokenSignature === displayedTokenSignatureRef.current) {
      return
    }

    const previousSignature = displayedTokenSignatureRef.current
    displayedTokenSignatureRef.current = tokenSignature
    const tokenSource = map.getSource('spawn-tokens') as
      | GeoJSONSource
      | undefined

    if (!tokenSource) {
      return
    }

    if (!map.getLayer('spawn-token-art')) {
      tokenSource.setData(createPointCollection(tokens))
      return
    }

    tokenAnimationRevisionRef.current += 1
    const animationRevision = tokenAnimationRevisionRef.current

    if (tokenUpdateTimeoutRef.current !== null) {
      window.clearTimeout(tokenUpdateTimeoutRef.current)
      tokenUpdateTimeoutRef.current = null
    }

    map.setPaintProperty('spawn-token-art', 'icon-opacity', 0)

    if (previousSignature === null) {
      tokenSource.setData(createPointCollection(tokens))
      window.requestAnimationFrame(() => {
        if (
          mapRef.current === map &&
          tokenAnimationRevisionRef.current === animationRevision
        ) {
          map.setPaintProperty('spawn-token-art', 'icon-opacity', 1)
        }
      })
      return
    }

    tokenUpdateTimeoutRef.current = window.setTimeout(() => {
      tokenUpdateTimeoutRef.current = null

      if (
        mapRef.current !== map ||
        tokenAnimationRevisionRef.current !== animationRevision
      ) {
        return
      }

      const currentSource = map.getSource('spawn-tokens') as
        | GeoJSONSource
        | undefined
      currentSource?.setData(createPointCollection(tokensRef.current))

      window.requestAnimationFrame(() => {
        if (
          mapRef.current === map &&
          tokenAnimationRevisionRef.current === animationRevision
        ) {
          map.setPaintProperty('spawn-token-art', 'icon-opacity', 1)
        }
      })
    }, SPAWN_TOKEN_VISIBILITY_TRANSITION_MS)
  }, [mapReady, mapRef, tokens, tokensRef])

  useEffect(
    () => () => {
      tokenAnimationRevisionRef.current += 1

      if (tokenUpdateTimeoutRef.current !== null) {
        window.clearTimeout(tokenUpdateTimeoutRef.current)
      }
    },
    []
  )
}
