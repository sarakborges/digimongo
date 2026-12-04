import { useCallback, useEffect, useRef, useState } from 'react'

import type { CapturedDigimon, DigimonEncounter } from '../../../Types'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import { usePlayerCollection } from '../../../Helpers/Systems/Collection'
import { useGameMap, usePlayerMapPosition } from '../../../Helpers/Systems/Map'
import { usePlayerLocation, usePlayerMovement } from '../../../Helpers/Systems/Player'
import { usePlayerProfile } from '../../../Helpers/Systems/Profile'
import { useSpawnTokens } from '../../../Helpers/Systems/Spawns'

import { CaptureScreen } from './CaptureScreen'
import { CaptureSuccessScreen } from './CaptureSuccessScreen'
import { Joystick } from './Joystick'
import { LoadingScreen } from './LoadingScreen'
import { MapAttribution } from './MapAttribution'
import { Onboarding } from '../Onboarding'

import './Game.style.css'

export function Game() {
  const tokensRef = useRef<DigimonEncounter[]>([])
  const joystickInputRef = useRef({ x: 0, y: 0 })

  const [loadingFinished, setLoadingFinished] = useState(false)
  const [selectedEncounter, setSelectedEncounter] =
    useState<DigimonEncounter | null>(null)
  const [lastCapturedDigimon, setLastCapturedDigimon] =
    useState<CapturedDigimon | null>(null)
  const [captureTransitionVisible, setCaptureTransitionVisible] =
    useState(false)
  const [screenTransitionVisible, setScreenTransitionVisible] =
    useState(false)

  const { profile, saveProfile } = usePlayerProfile()
  const { addDigimon } = usePlayerCollection()
  const { position, setPosition, positionRef, error, retryLocation } =
    usePlayerLocation(profile !== null)

  const handleEncounterSelect = useCallback((encounter: DigimonEncounter) => {
    setSelectedEncounter(encounter)
    setScreenTransitionVisible(true)
  }, [])

  const { mapContainerRef, mapRef, mapReady } = useGameMap({
    initialPosition: position,
    positionRef,
    tokensRef,
    onEncounterSelect: handleEncounterSelect
  })

  const { removeEncounter } = useSpawnTokens({
    position,
    mapRef,
    mapReady,
    tokensRef
  })

  usePlayerMovement({
    mapRef,
    mapReady,
    positionRef,
    setPosition,
    joystickInputRef
  })
  usePlayerMapPosition({ position, mapRef, mapReady })

  const handleCaptureSuccess = useCallback(
    (encounter: DigimonEncounter) => {
      const result = addDigimon(encounter)

      removeEncounter(encounter.id)
      setLastCapturedDigimon(result.digimon)
      setSelectedEncounter(null)
      setCaptureTransitionVisible(true)
    },
    [addDigimon, removeEncounter]
  )

  useEffect(() => {
    if (!captureTransitionVisible) {
      return
    }

    const timeout = window.setTimeout(() => {
      setCaptureTransitionVisible(false)
    }, 760)

    return () => window.clearTimeout(timeout)
  }, [captureTransitionVisible])

  useEffect(() => {
    if (!screenTransitionVisible) {
      return
    }

    const timeout = window.setTimeout(() => {
      setScreenTransitionVisible(false)
    }, 900)

    return () => window.clearTimeout(timeout)
  }, [screenTransitionVisible])

  const handleCaptureExit = useCallback(() => {
    setSelectedEncounter(null)
    setScreenTransitionVisible(true)
  }, [])

  const handleSuccessReturn = useCallback(() => {
    setLastCapturedDigimon(null)
    setScreenTransitionVisible(true)
  }, [])

  const selectedSpecies = selectedEncounter
    ? DIGIMON_SPECIES[selectedEncounter.speciesId]
    : null
  const capturedSpecies = lastCapturedDigimon
    ? DIGIMON_SPECIES[lastCapturedDigimon.speciesId]
    : null

  return (
    <main className="game">
      <div className="game-stage">
        {profile && position && (
          <div
            ref={mapContainerRef}
            className={`game-map ${mapReady ? 'game-map-visible' : ''}`}
            aria-label="Mapa da região do jogador"
          />
        )}

        <div className="game-canvas">
          {!profile ? (
            <Onboarding onProfileCreated={saveProfile} />
          ) : (
            <>
              {mapReady && !selectedEncounter && !lastCapturedDigimon && (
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

              {selectedEncounter && selectedSpecies && (
                <CaptureScreen
                  encounter={selectedEncounter}
                  species={selectedSpecies}
                  onSuccess={handleCaptureSuccess}
                  onExit={handleCaptureExit}
                />
              )}

              {lastCapturedDigimon && capturedSpecies && (
                <CaptureSuccessScreen
                  digimon={lastCapturedDigimon}
                  species={capturedSpecies}
                  onReturnToMap={handleSuccessReturn}
                />
              )}

              {captureTransitionVisible && (
                <div className="game-capture-transition" aria-hidden="true" />
              )}

              {screenTransitionVisible && (
                <div
                  className="game-screen-transition"
                  aria-hidden="true"
                  onAnimationEnd={() => setScreenTransitionVisible(false)}
                />
              )}
            </>
          )}
        </div>
      </div>
    </main>
  )
}
