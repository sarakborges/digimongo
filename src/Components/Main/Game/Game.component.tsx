import { useCallback, useRef, useState } from 'react'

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
  const [capturePersisted, setCapturePersisted] = useState(true)
  const [captureTransitionVisible, setCaptureTransitionVisible] =
    useState(false)

  const { profile, saveProfile } = usePlayerProfile()
  const { collection, addDigimon } = usePlayerCollection()
  const { position, setPosition, positionRef, error, retryLocation } =
    usePlayerLocation(profile !== null)

  const handleEncounterSelect = useCallback((encounter: DigimonEncounter) => {
    setSelectedEncounter(encounter)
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
      setCapturePersisted(result.persisted)
      setSelectedEncounter(null)
      setCaptureTransitionVisible(true)
    },
    [addDigimon, removeEncounter]
  )

  const handleCaptureExit = useCallback(() => {
    setSelectedEncounter(null)
  }, [])

  const handleSuccessReturn = useCallback(() => {
    setLastCapturedDigimon(null)
  }, [])

  const selectedSpecies = selectedEncounter
    ? DIGIMON_SPECIES[selectedEncounter.speciesId]
    : null
  const capturedSpecies = lastCapturedDigimon
    ? DIGIMON_SPECIES[lastCapturedDigimon.speciesId]
    : null

  return (
    <main className="game">
      {!profile ? (
        <Onboarding onProfileCreated={saveProfile} />
      ) : (
        <>
          {position && (
            <div
              ref={mapContainerRef}
              className={`game-map ${mapReady ? 'game-map-visible' : ''}`}
              aria-label="Mapa da região do jogador"
            />
          )}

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
              collectionCount={collection.length}
              persisted={capturePersisted}
              onReturnToMap={handleSuccessReturn}
            />
          )}

          {captureTransitionVisible && (
            <div
              className="game-capture-transition"
              aria-hidden="true"
              onAnimationEnd={() => setCaptureTransitionVisible(false)}
            />
          )}
        </>
      )}
    </main>
  )
}
