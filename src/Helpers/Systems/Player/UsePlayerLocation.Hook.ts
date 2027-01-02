import { useEffect, useRef, useState } from 'react'

import type { Coordinates } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

export function usePlayerLocation(enabled = true) {
  const positionRef = useRef<Coordinates | null>(null)
  const gpsAttemptRef = useRef<number | null>(null)
  const [position, setPosition] = useState<Coordinates | null>(null)
  const [locationAttempt, setLocationAttempt] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!enabled || gpsAttemptRef.current === locationAttempt) {
      return
    }

    gpsAttemptRef.current = locationAttempt

    if (!('geolocation' in navigator)) {
      setError(getTexts('GAME_LOCATION_UNSUPPORTED_ERROR'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const startingPosition = {
          latitude: coords.latitude,
          longitude: coords.longitude,
          accuracy: coords.accuracy
        }

        positionRef.current = startingPosition
        setPosition(startingPosition)
        setError('')
      },
      (geoError) => {
        const messages: Record<number, string> = {
          1: getTexts('GAME_LOCATION_PERMISSION_DENIED_ERROR'),
          2: getTexts('GAME_LOCATION_UNAVAILABLE_ERROR'),
          3: getTexts('GAME_LOCATION_TIMEOUT_ERROR')
        }

        setError(
          messages[geoError.code] ?? getTexts('GAME_LOCATION_GENERIC_ERROR')
        )
      },
      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 20000
      }
    )
  }, [enabled, locationAttempt])

  function retryLocation() {
    setError('')
    setLocationAttempt((current) => current + 1)
  }

  return { position, setPosition, positionRef, error, retryLocation }
}
