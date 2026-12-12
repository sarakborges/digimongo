import { GameCaptureLayer } from '../GameCaptureLayer'
import { GamePointLayer } from '../GamePointLayer'
import type { GameSceneController } from '../GameScene/GameScene.type'
import { GameWorldOverlay } from '../GameWorldOverlay'

import './GameSceneWorldLayers.style.css'

type GameSceneWorldLayersProps = {
  controller: GameSceneController
}

export function GameSceneWorldLayers({
  controller
}: GameSceneWorldLayersProps) {
  const {
    loadingFinished,
    handleLoadingFinished,
    profile,
    markPoiIntroductionSeen,
    markDungeonIntroductionSeen,
    position,
    mapReady,
    pointsOfInterestReady,
    error,
    isMapActive,
    gameToasts,
    handleJoystickInput,
    retryLocation,
    dismissGameToast,
    handleOpenMenu,
    handleOpenProfile,
    handleOpenQuests,
    selectedPointOfInterest,
    selectedDungeon,
    handleCollectPointOfInterestReward,
    handleClosePointOfInterest,
    handleCloseDungeon,
    selectedEncounter,
    selectedSpecies,
    capturedSpecies,
    lastCaptureRewards,
    isSavingCapture,
    captureSaveError,
    retryCaptureSave,
    handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn
  } = controller
  const pointOfInterest = selectedPointOfInterest
    ? {
        ...selectedPointOfInterest,
        cooldownUntil:
          profile.pointOfInterestCooldowns?.[selectedPointOfInterest.id]
      }
    : null

  return (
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
        onOpenQuests={handleOpenQuests}
      />

      <GamePointLayer
        pointOfInterest={pointOfInterest}
        dungeon={selectedDungeon}
        showPoiIntroduction={!profile.seenPages.includes('poi')}
        showDungeonIntroduction={!profile.seenPages.includes('dungeon')}
        onDismissPoiIntroduction={markPoiIntroductionSeen}
        onDismissDungeonIntroduction={markDungeonIntroductionSeen}
        onCollectReward={handleCollectPointOfInterestReward}
        onClosePointOfInterest={handleClosePointOfInterest}
        onCloseDungeon={handleCloseDungeon}
      />

      <GameCaptureLayer
        encounter={selectedEncounter}
        encounterSpecies={selectedSpecies ?? undefined}
        capturedSpecies={capturedSpecies ?? undefined}
        rewards={lastCaptureRewards}
        isSavingCapture={isSavingCapture}
        captureSaveError={captureSaveError}
        onCaptureSuccess={handleCaptureSuccess}
        onRetryCaptureSave={retryCaptureSave}
        onCaptureFlee={handleCaptureFlee}
        onCaptureExit={handleCaptureExit}
        onViewDigimon={handleViewCapturedDigimon}
        onReturnToMap={handleSuccessReturn}
      />
    </>
  )
}
