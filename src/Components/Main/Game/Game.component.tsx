import { useCallback, useEffect, useState } from 'react'

import type {
  CapturedDigimon,
  DigimonEncounter,
  PointOfInterest
} from '../../../Types'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import { POINT_OF_INTEREST_COOLDOWN_MS } from '../../../Constants/Game.constants'
import { DIGIMON_TRAINING_LEVEL_STEP } from '../../../Constants/Progression.constants'
import { getDigimonTrainingCost } from '../../../Helpers/Digimon'
import { getTexts } from '../../../Helpers/Language'
import { usePlayerCollection } from '../../../Helpers/Systems/Collection'
import { usePlayerProfile } from '../../../Helpers/Systems/Profile'
import { usePlayerDigitamas } from '../../../Helpers/Systems/Digitamas'
import { useGameNotifications } from '../../../Helpers/Systems/Notifications'
import { useGameWorld } from '../../../Helpers/Systems/World'
import { useGameCaptureFlow } from '../../../Helpers/Systems/Capture'
import { useGameNavigation } from '../../../Helpers/Systems/Navigation'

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

export function Game() {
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
  const [selectedCapturedDigimonId, setSelectedCapturedDigimonId] = useState<
    string | null
  >(null)
  const [visibleCollectionIds, setVisibleCollectionIds] = useState<string[]>([])

  const {
    activeGameScreen,
    screenTransitionKey,
    detailsReturnDestination,
    triggerTransition,
    transitionTo,
    openDetails,
    returnFromDetails,
    completeTransition
  } = useGameNavigation()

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
  const handlePointOfInterestSelect = useCallback(
    (point: PointOfInterest) => {
      const cooldownUntil =
        profile?.pointOfInterestCooldowns?.[point.id] ?? undefined

      setSelectedPointOfInterest({
        ...point,
        ...(cooldownUntil ? { cooldownUntil } : {})
      })
      triggerTransition()
    },
    [profile?.pointOfInterestCooldowns, triggerTransition]
  )

  const handleClosePointOfInterest = useCallback(() => {
    setSelectedPointOfInterest(null)
    triggerTransition()
  }, [triggerTransition])

  const handleDungeonSelect = useCallback((dungeon: PointOfInterest) => {
    setSelectedDungeon(dungeon)
    triggerTransition()
  }, [triggerTransition])

  const handleCloseDungeon = useCallback(() => {
    setSelectedDungeon(null)
    triggerTransition()
  }, [triggerTransition])

  const handleEncounterSelect = useCallback(
    (encounter: DigimonEncounter) => {
      setSelectedEncounter(encounter)
      triggerTransition()
    },
    [triggerTransition]
  )
  const handleClearEncounter = useCallback(() => {
    setSelectedEncounter(null)
  }, [])

  const {
    mapContainerRef,
    mapReady,
    pointsOfInterestReady,
    position,
    error,
    retryLocation,
    removeEncounter,
    handleJoystickInput
  } = useGameWorld({
    profile,
    onEncounterSelect: handleEncounterSelect,
    onPointOfInterestSelect: handlePointOfInterestSelect,
    onDungeonSelect: handleDungeonSelect
  })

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

  const handleOpenCapturedDigimonFromMap = useCallback(
    (digimonId: string) => {
      setSelectedCapturedDigimonId(digimonId)
      openDetails('map')
    },
    [openDetails]
  )
  const handleReturnToMap = useCallback(
    () => transitionTo('map'),
    [transitionTo]
  )

  const {
    lastCapturedDigimon,
    lastCaptureRewards,
    captureFlashVisible,
    handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn,
    handleCaptureFlashEnd
  } = useGameCaptureFlow({
    addDigimon,
    addCaptureRewards,
    removeEncounter,
    updateDigimonCity,
    onTransition: triggerTransition,
    onClearEncounter: handleClearEncounter,
    onViewCapturedDigimon: handleOpenCapturedDigimonFromMap,
    onReturnToMap: handleReturnToMap
  })

  const handleOpenMenu = useCallback(
    () => transitionTo('menu'),
    [transitionTo]
  )
  const handleCloseMenu = useCallback(
    () => transitionTo('map'),
    [transitionTo]
  )
  const handleOpenProfile = useCallback(
    () => transitionTo('profile'),
    [transitionTo]
  )
  const handleCloseProfile = useCallback(
    () => transitionTo('map'),
    [transitionTo]
  )
  const handleOpenCollection = useCallback(
    () => transitionTo('collection'),
    [transitionTo]
  )
  const handleBackToMenu = useCallback(
    () => transitionTo('menu'),
    [transitionTo]
  )
  const handleOpenEncyclopedia = useCallback(
    () => transitionTo('encyclopedia'),
    [transitionTo]
  )
  const handleOpenDigimonDetails = useCallback(
    (digimon: CapturedDigimon) => {
      setSelectedCapturedDigimonId(digimon.id)
      openDetails('collection')
    },
    [openDetails]
  )
  const handleBackToCollection = returnFromDetails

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
    transitionTo(detailsReturnDestination)
  }, [
    addSpeciesCode,
    detailsReturnDestination,
    removeDigimon,
    selectedCapturedDigimon,
    transitionTo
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
                  onInputChange={handleJoystickInput}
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
                    handleCaptureFlashEnd()
                  }}
                />
              )}

              {screenTransitionKey > 0 && (
                <div
                  key={screenTransitionKey}
                  className="game-screen-transition"
                  aria-hidden="true"
                  onAnimationEnd={() =>
                    completeTransition(screenTransitionKey)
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
