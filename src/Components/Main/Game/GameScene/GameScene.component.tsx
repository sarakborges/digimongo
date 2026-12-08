import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import { getTexts } from '../../../../Helpers/Language'
import { Onboarding } from '../../Onboarding'
import { GameWorldOverlay } from '../GameWorldOverlay'
import { GamePointLayer } from '../GamePointLayer'
import { GameCaptureLayer } from '../GameCaptureLayer'
import { GameMenuLayer } from '../GameMenuLayer'
import { GameCollectionLayer } from '../GameCollectionLayer'
import { GameTransitionLayer } from '../GameTransitionLayer'
import type { useGameController } from '../../../../Helpers/Systems/Game'

import './GameScene.style.css'

import './GameScene.style.css'

type GameSceneProps = {
  controller: ReturnType<typeof useGameController>
  gameStageScale: number
}

export function GameScene({ controller, gameStageScale }: GameSceneProps) {
  const {
    loadingFinished,
    handleLoadingFinished,
    profile,
    saveProfile,
    collection,
    digitamas,
    selectedDigimon,
    previousDigimon,
    nextDigimon,
    selectedIndex,
    visibleCount,
    handleVisibleIdsChange,
    handleOpenFromCollection,
    handleRename,
    handleTrain,
    handleNavigate,
    handleDecompose,
    saveDigimonCollectionSort,
    gameToasts,
    dismissGameToast,
    levelUpLevel,
    dismissLevelUp,
    selectedEncounter,
    selectedPointOfInterest,
    selectedDungeon,
    handleClosePointOfInterest,
    handleCloseDungeon,
    handleCollectPointOfInterestReward,
    mapContainerRef,
    mapReady,
    pointsOfInterestReady,
    position,
    error,
    retryLocation,
    handleJoystickInput,
    lastCapturedDigimon,
    lastCaptureRewards,
    captureFlashVisible,
    handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn,
    handleCaptureFlashEnd,
    selectedSpecies,
    capturedSpecies,
    isMapActive,
    activeGameScreen,
    screenTransitionKey,
    completeTransition,
    handleOpenMenu,
    handleOpenProfile,
    handleOpenCollection,
    handleOpenEncyclopedia,
    handleBackToMenu,
    handleCloseMenu,
    handleCloseProfile,
    returnFromDetails
  } = controller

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
                onLoadingFinished={handleLoadingFinished}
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
                encounterSpecies={selectedSpecies ?? undefined}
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
                selectedDigimon={selectedDigimon}
                previousDigimon={previousDigimon}
                nextDigimon={nextDigimon}
                digitalEnergy={profile.digitalEnergy}
                speciesCodes={profile.speciesCodes}
                selectedIndex={selectedIndex}
                visibleCount={visibleCount}
                onBack={handleBackToMenu}
                onSelect={handleOpenFromCollection}
                onVisibleIdsChange={handleVisibleIdsChange}
                onSortPreferencesChange={saveDigimonCollectionSort}
                onTrain={handleTrain}
                onRename={handleRename}
                onBackFromDetails={returnFromDetails}
                onDecompose={handleDecompose}
                onNavigate={handleNavigate}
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
