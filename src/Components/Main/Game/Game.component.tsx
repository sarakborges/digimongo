import { useCallback, useEffect, useRef, useState } from 'react'

import type {
  CapturedDigimon,
  CaptureRewards,
  DigimonEncounter,
  PointOfInterest
} from '../../../Types'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import { POINT_OF_INTEREST_COOLDOWN_MS } from '../../../Constants/Game.constants'
import {
  DIGIMON_TRAINING_LEVEL_STEP,
  DIGITAL_ENERGY_PER_CAPTURE
} from '../../../Constants/Progression.constants'
import {
  PLAYER_XP_NO_ERRORS_BONUS,
  PLAYER_XP_PER_CAPTURE
} from '../../../Constants/PlayerProgression.constants'

import { getDigimonTrainingCost } from '../../../Helpers/Digimon'
import { reverseGeocodeCity } from '../../../Helpers/Geo'
import { getTexts } from '../../../Helpers/Language'
import { usePlayerCollection } from '../../../Helpers/Systems/Collection'
import {
  useGameMap,
  usePlayerMapPosition,
  useSpawnTokenMap
} from '../../../Helpers/Systems/Map'
import {
  usePlayerLocation,
  usePlayerMovement
} from '../../../Helpers/Systems/Player'
import { usePlayerProfile } from '../../../Helpers/Systems/Profile'
import { usePlayerDigitamas } from '../../../Helpers/Systems/Digitamas'
import { useGameNotifications } from '../../../Helpers/Systems/Notifications'
import { useSpawnTokens } from '../../../Helpers/Systems/Spawns'

import { Onboarding } from '../Onboarding'
import { CaptureScreen } from './CaptureScreen'
import { CaptureSuccessScreen } from './CaptureSuccessScreen'
import { DigimonCollectionScreen } from './DigimonCollectionScreen'
import { DigimonDetailsScreen } from './DigimonDetailsScreen'
import { DigitalEncyclopediaScreen } from './DigitalEncyclopediaScreen'
import { GameToastStack } from './GameToastStack'
import { Joystick } from './Joystick'
import { LevelUpModal } from './LevelUpModal'
import { LoadingScreen } from './LoadingScreen'
import { MainMenuButton } from './MainMenuButton'
import { MainMenuScreen } from './MainMenuScreen'
import { MapAttribution } from './MapAttribution'
import { PlayerProfileButton } from './PlayerProfileButton'
import { PlayerProfileScreen } from './PlayerProfileScreen'
import { DungeonScreen } from './DungeonScreen'
import { PointOfInterestScreen } from './PointOfInterestScreen'

import './Game.style.css'

type GameScreen =
  | 'map'
  | 'menu'
  | 'collection'
  | 'details'
  | 'profile'
  | 'encyclopedia'

export function Game() {
  const tokensRef = useRef<DigimonEncounter[]>([])
  const joystickInputRef = useRef({ x: 0, y: 0 })
  const [loadingFinished, setLoadingFinished] = useState(false)
  const [gameStageScale, setGameStageScale] = useState(() =>
    Math.min(window.innerWidth / 360, window.innerHeight / 640)
  )
  const [selectedEncounter, setSelectedEncounter] =
    useState<DigimonEncounter | null>(null)
  const [selectedPointOfInterest, setSelectedPointOfInterest] =
    useState<PointOfInterest | null>(null)
  const [selectedDungeon, setSelectedDungeon] =
    useState<PointOfInterest | null>(null)
  const [lastCapturedDigimon, setLastCapturedDigimon] =
    useState<CapturedDigimon | null>(null)
  const [lastCaptureRewards, setLastCaptureRewards] = useState<CaptureRewards>({
    digitalEnergy: 0,
    speciesCode: 0,
    experience: 0,
    noErrorsBonus: 0
  })
  const [selectedCapturedDigimonId, setSelectedCapturedDigimonId] = useState<
    string | null
  >(null)
  const [detailsReturnDestination, setDetailsReturnDestination] = useState<
    'map' | 'collection'
  >('collection')
  const [visibleCollectionIds, setVisibleCollectionIds] = useState<string[]>([])
  const [activeGameScreen, setActiveGameScreen] = useState<GameScreen>('map')
  const [screenTransitionKey, setScreenTransitionKey] = useState(0)
  const [captureFlashVisible, setCaptureFlashVisible] = useState(false)
  const [pointOfInterestCooldownRefresh, setPointOfInterestCooldownRefresh] =
    useState(0)

  useEffect(() => {
    const updateGameStageScale = () => {
      setGameStageScale(
        Math.min(window.innerWidth / 360, window.innerHeight / 640)
      )
    }

    window.addEventListener('resize', updateGameStageScale)
    window.addEventListener('orientationchange', updateGameStageScale)

    return () => {
      window.removeEventListener('resize', updateGameStageScale)
      window.removeEventListener('orientationchange', updateGameStageScale)
    }
  }, [])

  const {
    profile,
    saveProfile,
    saveDigimonCollectionSort,
    addCaptureRewards,
    collectPointOfInterestReward,
    addSpeciesCode,
    spendTrainingResources
  } = usePlayerProfile()

  const {
    collection,
    addDigimon,
    removeDigimon,
    updateDigimonLevel,
    updateDigimonNickname,
    updateDigimonCity
  } = usePlayerCollection()
  const { digitamas } = usePlayerDigitamas()
  const {
    gameToasts,
    dismissGameToast,
    levelUpLevel,
    dismissLevelUp
  } = useGameNotifications({ profile, digitamas })

  const handleVisibleCollectionIdsChange = useCallback((ids: string[]) => {
    setVisibleCollectionIds((currentIds) =>
      currentIds.length === ids.length &&
      currentIds.every((id, index) => id === ids[index])
        ? currentIds
        : ids
    )
  }, [])
  const { position, setPosition, positionRef, error, retryLocation } =
    usePlayerLocation(profile !== null)

  const handleEncounterSelect = useCallback((encounter: DigimonEncounter) => {
    setSelectedEncounter(encounter)
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handlePointOfInterestSelect = useCallback(
    (point: PointOfInterest) => {
      const cooldownUntil =
        profile?.pointOfInterestCooldowns?.[point.id] ?? undefined

      setSelectedPointOfInterest({
        ...point,
        ...(cooldownUntil ? { cooldownUntil } : {})
      })
      setScreenTransitionKey((current) => current + 1)
    },
    [profile?.pointOfInterestCooldowns]
  )

  const handleClosePointOfInterest = useCallback(() => {
    setSelectedPointOfInterest(null)
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleDungeonSelect = useCallback((dungeon: PointOfInterest) => {
    setSelectedDungeon(dungeon)
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleCloseDungeon = useCallback(() => {
    setSelectedDungeon(null)
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const {
    mapContainerRef,
    mapRef,
    mapReady,
    pointsOfInterestReady
  } = useGameMap({
    initialPosition: position,
    positionRef,
    tokensRef,
    onEncounterSelect: handleEncounterSelect,
    onPointOfInterestSelect: handlePointOfInterestSelect,
    onDungeonSelect: handleDungeonSelect
  })

  const pointOfInterestCooldowns =
    profile?.pointOfInterestCooldowns ?? {}

  useEffect(() => {
    const map = mapRef.current

    if (!mapReady || !map) {
      return
    }

    let expirationTimeout: number | undefined

    const applyCooldowns = () => {
      const now = Date.now()
      let nextCooldownExpiration = Number.POSITIVE_INFINITY

      Object.entries(pointOfInterestCooldowns).forEach(
        ([pointId, cooldownUntil]) => {
          const isAvailable = cooldownUntil <= now

          map.setFeatureState(
            { source: 'pois', id: pointId },
            { available: isAvailable }
          )

          if (!isAvailable) {
            nextCooldownExpiration = Math.min(
              nextCooldownExpiration,
              cooldownUntil
            )
          }
        }
      )

      if (expirationTimeout !== undefined) {
        window.clearTimeout(expirationTimeout)
      }

      if (Number.isFinite(nextCooldownExpiration)) {
        expirationTimeout = window.setTimeout(() => {
          setPointOfInterestCooldownRefresh((current) => current + 1)
        }, Math.max(nextCooldownExpiration - Date.now() + 25, 0))
      } else {
        expirationTimeout = undefined
      }
    }

    const handleSourceData = (event: { sourceId?: string }) => {
      if (
        event.sourceId === 'pois' &&
        map.isSourceLoaded('pois')
      ) {
        applyCooldowns()
      }
    }

    map.on('sourcedata', handleSourceData)

    if (map.isSourceLoaded('pois')) {
      applyCooldowns()
    }

    return () => {
      map.off('sourcedata', handleSourceData)
      if (expirationTimeout !== undefined) {
        window.clearTimeout(expirationTimeout)
      }
    }
  }, [
    mapReady,
    mapRef,
    pointOfInterestCooldowns,
    pointOfInterestCooldownRefresh
  ])

  const handleCollectPointOfInterestReward = useCallback(() => {
    if (!selectedPointOfInterest) {
      return
    }

    const cooldownUntil = collectPointOfInterestReward(
      selectedPointOfInterest.id,
      POINT_OF_INTEREST_COOLDOWN_MS
    )

    if (!cooldownUntil) {
      return
    }

    setSelectedPointOfInterest((current) =>
      current?.id === selectedPointOfInterest.id
        ? { ...current, cooldownUntil }
        : current
    )
  }, [collectPointOfInterestReward, selectedPointOfInterest])

  const { nearbyTokens, removeEncounter } = useSpawnTokens({ position })

  useSpawnTokenMap({ tokens: nearbyTokens, mapRef, mapReady, tokensRef })

  usePlayerMovement({
    mapRef,
    mapReady,
    positionRef,
    setPosition,
    joystickInputRef
  })
  usePlayerMapPosition({ positionRef, mapRef, mapReady })

  const handleCaptureSuccess = useCallback(
    (encounter: DigimonEncounter, noErrors: boolean) => {
      const result = addDigimon(encounter)
      const noErrorsBonus = noErrors ? PLAYER_XP_NO_ERRORS_BONUS : 0
      const rewardsGranted =
        result.persisted &&
        addCaptureRewards(
          encounter.speciesId,
          DIGITAL_ENERGY_PER_CAPTURE,
          noErrorsBonus
        )

      setLastCaptureRewards(
        rewardsGranted
          ? {
              digitalEnergy: DIGITAL_ENERGY_PER_CAPTURE,
              speciesCode: 1,
              experience: PLAYER_XP_PER_CAPTURE,
              noErrorsBonus
            }
          : {
              digitalEnergy: 0,
              speciesCode: 0,
              experience: 0,
              noErrorsBonus: 0
            }
      )
      removeEncounter(encounter.id)
      setLastCapturedDigimon(result.digimon)
      setCaptureFlashVisible(true)

      if (!encounter.city && result.persisted) {
        void reverseGeocodeCity(encounter).then((city) => {
          if (city) {
            updateDigimonCity(result.digimon.id, city)
          }
        })
      }
    },
    [addCaptureRewards, addDigimon, removeEncounter, updateDigimonCity]
  )

  const handleCaptureFlee = useCallback(
    (encounterId: string) => removeEncounter(encounterId),
    [removeEncounter]
  )

  const handleCaptureExit = useCallback(() => {
    setSelectedEncounter(null)
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleViewCapturedDigimon = useCallback(() => {
    if (!lastCapturedDigimon) {
      return
    }

    setSelectedCapturedDigimonId(lastCapturedDigimon.id)
    setDetailsReturnDestination('map')
    setLastCapturedDigimon(null)
    setLastCaptureRewards({
      digitalEnergy: 0,
      speciesCode: 0,
      experience: 0,
      noErrorsBonus: 0
    })
    setActiveGameScreen('details')
    setScreenTransitionKey((current) => current + 1)
  }, [lastCapturedDigimon])

  const handleSuccessReturn = useCallback(() => {
    setLastCapturedDigimon(null)
    setLastCaptureRewards({
      digitalEnergy: 0,
      speciesCode: 0,
      experience: 0,
      noErrorsBonus: 0
    })
    setActiveGameScreen('map')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleOpenMenu = useCallback(() => {
    setActiveGameScreen('menu')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleCloseMenu = useCallback(() => {
    setActiveGameScreen('map')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleOpenProfile = useCallback(() => {
    setActiveGameScreen('profile')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleCloseProfile = useCallback(() => {
    setActiveGameScreen('map')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleOpenCollection = useCallback(() => {
    setActiveGameScreen('collection')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleBackToMenu = useCallback(() => {
    setActiveGameScreen('menu')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleOpenEncyclopedia = useCallback(() => {
    setActiveGameScreen('encyclopedia')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleOpenDigimonDetails = useCallback((digimon: CapturedDigimon) => {
    setSelectedCapturedDigimonId(digimon.id)
    setDetailsReturnDestination('collection')
    setActiveGameScreen('details')
    setScreenTransitionKey((current) => current + 1)
  }, [])

  const handleBackToCollection = useCallback(() => {
    setActiveGameScreen(detailsReturnDestination)
    setScreenTransitionKey((current) => current + 1)
  }, [detailsReturnDestination])

  const selectedSpecies = selectedEncounter
    ? DIGIMON_SPECIES[selectedEncounter.speciesId]
    : null
  const capturedSpecies = lastCapturedDigimon
    ? DIGIMON_SPECIES[lastCapturedDigimon.speciesId]
    : null
  const selectedCapturedDigimon = selectedCapturedDigimonId
    ? collection.find((digimon) => digimon.id === selectedCapturedDigimonId)
    : undefined
  const selectedCapturedSpecies = selectedCapturedDigimon
    ? DIGIMON_SPECIES[selectedCapturedDigimon.speciesId]
    : undefined
  const selectedCapturedDigimonIndex = visibleCollectionIds.indexOf(
    selectedCapturedDigimonId ?? ''
  )

  const previousCapturedDigimonId =
    selectedCapturedDigimonIndex > 0
      ? visibleCollectionIds[selectedCapturedDigimonIndex - 1]
      : null
  const nextCapturedDigimonId =
    selectedCapturedDigimonIndex >= 0 &&
    selectedCapturedDigimonIndex < visibleCollectionIds.length - 1
      ? visibleCollectionIds[selectedCapturedDigimonIndex + 1]
      : null
  const previousCapturedDigimon = previousCapturedDigimonId
    ? collection.find((digimon) => digimon.id === previousCapturedDigimonId)
    : undefined
  const nextCapturedDigimon = nextCapturedDigimonId
    ? collection.find((digimon) => digimon.id === nextCapturedDigimonId)
    : undefined

  const handleRenameDigimon = useCallback(
    (digimonId: string, nickname: string) => {
      updateDigimonNickname(digimonId, nickname)
    },
    [updateDigimonNickname]
  )

  const handleTrainSelectedDigimon = useCallback(() => {
    if (!selectedCapturedDigimon) {
      return
    }

    const currentLevel = selectedCapturedDigimon.level ?? 1
    const trainingCost = getDigimonTrainingCost(currentLevel)

    if (!trainingCost) {
      return
    }

    const nextLevel = currentLevel + DIGIMON_TRAINING_LEVEL_STEP

    if (!updateDigimonLevel(selectedCapturedDigimon.id, nextLevel)) {
      return
    }

    if (
      !spendTrainingResources(selectedCapturedDigimon.speciesId, trainingCost)
    ) {
      updateDigimonLevel(selectedCapturedDigimon.id, currentLevel)
    }
  }, [selectedCapturedDigimon, spendTrainingResources, updateDigimonLevel])

  const handleNavigateCapturedDigimon = useCallback(
    (direction: -1 | 1) => {
      if (selectedCapturedDigimonIndex < 0) {
        return
      }

      const nextId =
        visibleCollectionIds[selectedCapturedDigimonIndex + direction]

      if (nextId) {
        setSelectedCapturedDigimonId(nextId)
      }
    },
    [selectedCapturedDigimonIndex, visibleCollectionIds]
  )

  const handleDecomposeDigimon = useCallback(() => {
    if (!selectedCapturedDigimon) {
      return
    }

    const wasRemoved = removeDigimon(selectedCapturedDigimon.id)

    if (wasRemoved) {
      addSpeciesCode(selectedCapturedDigimon.speciesId)
    }

    setSelectedCapturedDigimonId(null)
    setActiveGameScreen(detailsReturnDestination)
    setScreenTransitionKey((current) => current + 1)
  }, [
    addSpeciesCode,
    detailsReturnDestination,
    removeDigimon,
    selectedCapturedDigimon
  ])

  const isMapActive =
    mapReady &&
    loadingFinished &&
    activeGameScreen === 'map' &&
    !selectedEncounter &&
    !selectedPointOfInterest &&
    !selectedDungeon &&
    !lastCapturedDigimon

  return (
    <main className="game">
      <div
        className="game-stage"
        style={{
          transform: `translate(-50%, -50%) scale(${gameStageScale})`
        }}
      >
        {profile && position && (
          <div
            ref={mapContainerRef}
            className={`game-map ${isMapActive ? 'game-map-visible' : ''}`}
            aria-label={getTexts('GAME_PLAYER_MAP_LABEL')}
          />
        )}

        <div className="game-canvas">
          {!profile ? (
            <Onboarding onProfileCreated={saveProfile} />
          ) : (
            <>
              {isMapActive && (
                <Joystick
                  onInputChange={(input) => {
                    joystickInputRef.current = input
                  }}
                />
              )}

              {loadingFinished && (
                <MapAttribution visible={isMapActive}>
                  <GameToastStack
                    toasts={gameToasts}
                    onDismiss={dismissGameToast}
                  />
                </MapAttribution>
              )}

              {!loadingFinished && (
                <LoadingScreen
                  error={error}
                  locationReady={position !== null}
                  mapReady={mapReady}
                  pointsOfInterestReady={pointsOfInterestReady}
                  onRetry={retryLocation}
                  onFinished={() => setLoadingFinished(true)}
                />
              )}

              {isMapActive && <MainMenuButton onClick={handleOpenMenu} />}

              {isMapActive && profile && (
                <PlayerProfileButton
                  name={profile.name}
                  experience={profile.experience}
                  onClick={handleOpenProfile}
                />
              )}

              {selectedPointOfInterest && (
                <PointOfInterestScreen
                  point={selectedPointOfInterest}
                  onCollectReward={handleCollectPointOfInterestReward}
                  onClose={handleClosePointOfInterest}
                />
              )}

              {selectedDungeon && (
                <DungeonScreen
                  point={selectedDungeon}
                  onClose={handleCloseDungeon}
                />
              )}

              {selectedEncounter && selectedSpecies && (
                <CaptureScreen
                  encounter={selectedEncounter}
                  species={selectedSpecies}
                  onSuccess={handleCaptureSuccess}
                  onFlee={handleCaptureFlee}
                  onExit={handleCaptureExit}
                />
              )}

              {lastCapturedDigimon && capturedSpecies && (
                <CaptureSuccessScreen
                  species={capturedSpecies}
                  rewards={lastCaptureRewards}
                  onViewDigimon={handleViewCapturedDigimon}
                  onReturnToMap={handleSuccessReturn}
                />
              )}

              {activeGameScreen === 'menu' && (
                <MainMenuScreen
                  onClose={handleCloseMenu}
                  onOpenDigimons={handleOpenCollection}
                  onOpenEncyclopedia={handleOpenEncyclopedia}
                />
              )}

              {activeGameScreen === 'encyclopedia' && (
                <DigitalEncyclopediaScreen
                  speciesById={DIGIMON_SPECIES}
                  onBack={handleBackToMenu}
                />
              )}

              {activeGameScreen === 'profile' && profile && (
                <PlayerProfileScreen
                  name={profile.name}
                  experience={profile.experience}
                  digitalEnergy={profile.digitalEnergy}
                  digimonCount={collection.length}
                  onClose={handleCloseProfile}
                />
              )}

              {(activeGameScreen === 'collection' ||
                activeGameScreen === 'details') && (
                <DigimonCollectionScreen
                  collection={collection}
                  digitamas={digitamas}
                  speciesById={DIGIMON_SPECIES}
                  hidden={activeGameScreen === 'details'}
                  sortPreferences={profile.digimonCollectionSort}
                  onBack={handleBackToMenu}
                  onSelect={handleOpenDigimonDetails}
                  onVisibleDigimonIdsChange={handleVisibleCollectionIdsChange}
                  onSortPreferencesChange={saveDigimonCollectionSort}
                />
              )}

              {activeGameScreen === 'details' && selectedCapturedDigimon && (
                <DigimonDetailsScreen
                  digimon={selectedCapturedDigimon}
                  species={selectedCapturedSpecies}
                  previousDigimon={previousCapturedDigimon}
                  previousSpecies={
                    previousCapturedDigimon
                      ? DIGIMON_SPECIES[previousCapturedDigimon.speciesId]
                      : undefined
                  }
                  nextDigimon={nextCapturedDigimon}
                  nextSpecies={
                    nextCapturedDigimon
                      ? DIGIMON_SPECIES[nextCapturedDigimon.speciesId]
                      : undefined
                  }
                  digitalEnergy={profile?.digitalEnergy ?? 0}
                  speciesCodes={profile?.speciesCodes ?? {}}
                  onTrain={handleTrainSelectedDigimon}
                  onRename={handleRenameDigimon}
                  onBack={handleBackToCollection}
                  onDecompose={handleDecomposeDigimon}
                  onNavigate={handleNavigateCapturedDigimon}
                  canNavigatePrevious={selectedCapturedDigimonIndex > 0}
                  canNavigateNext={
                    selectedCapturedDigimonIndex >= 0 &&
                    selectedCapturedDigimonIndex <
                      visibleCollectionIds.length - 1
                  }
                />
              )}

              {captureFlashVisible && (
                <div
                  className="game-capture-transition"
                  aria-hidden="true"
                  onAnimationEnd={() => {
                    setSelectedEncounter(null)
                    setCaptureFlashVisible(false)
                  }}
                />
              )}

              {screenTransitionKey > 0 && (
                <div
                  key={screenTransitionKey}
                  className="game-screen-transition"
                  aria-hidden="true"
                  onAnimationEnd={() =>
                    setScreenTransitionKey((current) =>
                      current === screenTransitionKey ? 0 : current
                    )
                  }
                />
              )}

              {levelUpLevel !== null && (
                <LevelUpModal
                  level={levelUpLevel}
                  onClose={dismissLevelUp}
                />
              )}
            </>
          )}
        </div>
      </div>
    </main>
  )
}
