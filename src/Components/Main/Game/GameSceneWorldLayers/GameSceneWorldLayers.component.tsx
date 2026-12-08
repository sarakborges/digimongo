import { GameCaptureLayer } from '../GameCaptureLayer'
import { GamePointLayer } from '../GamePointLayer'
import { GameWorldOverlay } from '../GameWorldOverlay'
import type { useGameController } from '../../../../Helpers/Systems/Game'

import './GameSceneWorldLayers.style.css'

type GameSceneWorldLayersProps = {
  controller: ReturnType<typeof useGameController>
}

export function GameSceneWorldLayers({
  controller
}: GameSceneWorldLayersProps) {
  const {
    loadingFinished,
    handleLoadingFinished,
    profile,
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
    selectedPointOfInterest,
    selectedDungeon,
    handleCollectPointOfInterestReward,
    handleClosePointOfInterest,
    handleCloseDungeon,
    selectedEncounter,
    selectedSpecies,
    capturedSpecies,
    lastCaptureRewards,
    handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn
  } = controller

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
    </>
  )
}
