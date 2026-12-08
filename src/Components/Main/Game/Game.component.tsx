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
import { GameWorldOverlay } from './GameWorldOverlay'
import { GamePointLayer } from './GamePointLayer'
import { GameCaptureLayer } from './GameCaptureLayer'
import { GameMenuLayer } from './GameMenuLayer'
import { GameCollectionLayer } from './GameCollectionLayer'
import { GameTransitionLayer } from './GameTransitionLayer'
import { DigimonCollectionScreen } from './DigimonCollectionScreen'
import { DigimonDetailsScreen } from './DigimonDetailsScreen'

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
              <GameWorldOverlay
                isMapActive={isMapActive}
                loadingFinished={loadingFinished}
                error={error}
                locationReady={position !== null}
                mapReady={mapReady}
                pointsOfInterestReady={pointsOfInterestReady}
                profileName={profile.name}
                experience={profile.experience}
                toasts={gameToasts}
                onJoystickInput={handleJoystickInput}
                onRetryLocation={retryLocation}
                onLoadingFinished={() => setLoadingFinished(true)}
                onDismissToast={dismissGameToast}
                onOpenMenu={handleOpenMenu}
                onOpenProfile={handleOpenProfile}
              />

              <GamePointLayer
                pointOfInterest={selectedPointOfInterest}
                dungeon={selectedDungeon}
                onCollectReward={handleCollectPointOfInterestReward}
                onClosePointOfInterest={handleClosePointOfInterest}
                onCloseDungeon={handleCloseDungeon}
              />

              <GameCaptureLayer
                encounter={selectedEncounter}
                encounterSpecies={selectedSpecies}
                capturedSpecies={capturedSpecies ?? undefined}
                rewards={lastCaptureRewards}
                onCaptureSuccess={handleCaptureSuccess}
                onCaptureFlee={handleCaptureFlee}
                onCaptureExit={handleCaptureExit}
                onViewDigimon={handleViewCapturedDigimon}
                onReturnToMap={handleSuccessReturn}
              />

              <GameMenuLayer
                screen={
                  activeGameScreen === 'menu' ||
                  activeGameScreen === 'profile' ||
                  activeGameScreen === 'encyclopedia'
                    ? activeGameScreen
                    : null
                }
                speciesById={DIGIMON_SPECIES}
                playerName={profile.name}
                experience={profile.experience}
                digitalEnergy={profile.digitalEnergy}
                digimonCount={collection.length}
                onCloseMenu={handleCloseMenu}
                onOpenDigimons={handleOpenCollection}
                onOpenEncyclopedia={handleOpenEncyclopedia}
                onCloseProfile={handleCloseProfile}
                onBackToMenu={handleBackToMenu}
              />

              <GameCollectionLayer
                screen={
                  activeGameScreen === 'collection' ||
                  activeGameScreen === 'details'
                    ? activeGameScreen
                    : null
                }
                collection={collection}
                digitamas={digitamas}
                speciesById={DIGIMON_SPECIES}
                sortPreferences={profile.digimonCollectionSort}
                selectedDigimon={selectedCapturedDigimon}
                previousDigimon={previousCapturedDigimon}
                nextDigimon={nextCapturedDigimon}
                digitalEnergy={profile.digitalEnergy}
                speciesCodes={profile.speciesCodes}
                selectedIndex={selectedCapturedDigimonIndex}
                visibleCount={visibleCollectionIds.length}
                onBack={handleBackToMenu}
                onSelect={handleOpenDigimonDetails}
                onVisibleIdsChange={handleVisibleCollectionIdsChange}
                onSortPreferencesChange={saveDigimonCollectionSort}
                onTrain={handleTrainSelectedDigimon}
                onRename={handleRenameDigimon}
                onBackFromDetails={handleBackToCollection}
                onDecompose={handleDecomposeDigimon}
                onNavigate={handleNavigateCapturedDigimon}
              />

              <GameTransitionLayer
                captureFlashVisible={captureFlashVisible}
                screenTransitionKey={screenTransitionKey}
                levelUpLevel={levelUpLevel}
                onCaptureFlashEnd={handleCaptureFlashEnd}
                onTransitionEnd={completeTransition}
                onCloseLevelUp={dismissLevelUp}
              />
            </>
          )}
        </div>
      </div>
    </main>
  )
}
