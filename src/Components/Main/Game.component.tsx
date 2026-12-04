import { useRef, useState } from 'react'

import type { TestToken } from '../../Types'

import { useGameMap, usePlayerMapPosition } from '../../Helpers/Systems/Map'
import { usePlayerLocation, usePlayerMovement } from '../../Helpers/Systems/Player'
import { usePlayerProfile } from '../../Helpers/Systems/Profile'
import { useSpawnTokens } from '../../Helpers/Systems/Spawns'

import { Joystick } from '../Joystick'
import { LoadingScreen } from '../LoadingScreen'
import { MapAttribution } from '../MapAttribution'
import { Onboarding } from '../Onboarding'

export function Game() {
  const tokensRef = useRef<TestToken[]>([])
  const joystickInputRef = useRef({ x: 0, y: 0 })

  const [loadingFinished, setLoadingFinished] = useState(false)
  const { profile, saveProfile } = usePlayerProfile()
  const { position, setPosition, positionRef, error, retryLocation } =
    usePlayerLocation(profile !== null)

  const { mapContainerRef, mapRef, mapReady } = useGameMap({
    initialPosition: position,
    positionRef,
    tokensRef
  })

  usePlayerMovement({ mapRef, mapReady, positionRef, setPosition, joystickInputRef })
  useSpawnTokens({ position, mapRef, mapReady, tokensRef })
  usePlayerMapPosition({ position, mapRef, mapReady })

  return (
    <main className="game">
      {!profile ? (
        <Onboarding onProfileCreated={saveProfile} />
      ) : (
        <>
          {position && (
            <div
              ref={mapContainerRef}
              className={`game__map ${mapReady ? 'game__map--visible' : ''}`}
              aria-label="Mapa da região do jogador"
            />
          )}

          {mapReady && (
            <Joystick
              onInputChange={(input) => {
                joystickInputRef.current = input
              }}
            />
          )}

          {mapReady && <MapAttribution />}

          {!loadingFinished && (
            <LoadingScreen
              error={error}
              mapReady={mapReady}
              onRetry={retryLocation}
              onFinished={() => setLoadingFinished(true)}
            />
          )}
        </>
      )}
    </main>
  )
}
