import { memo } from 'react'

import { GameToastStack } from '@/Components/Main/Game/GameToastStack'
import type { GameWorldOverlayProps } from '@/Components/Main/Game/GameWorldOverlay/GameWorldOverlay.type'
import { Joystick } from '@/Components/Main/Game/Joystick'
import { LoadingScreen } from '@/Components/Main/Game/LoadingScreen'
import { MainMenuButton } from '@/Components/Main/Game/MainMenuButton'
import { MapAttribution } from '@/Components/Main/Game/MapAttribution'
import { PlayerProfileButton } from '@/Components/Main/Game/PlayerProfileButton'
import { QuestsButton } from '@/Components/Main/Game/QuestsButton'

export const GameWorldOverlay = memo(function GameWorldOverlay({
  isMapActive,
  loadingFinished,
  error,
  locationReady,
  playerSessionReady,
  mapReady,
  pointsOfInterestReady,
  profileName,
  experience,
  toasts,
  onJoystickInput,
  onRetryLocation,
  onLoadingFinished,
  onDismissToast,
  onOpenMenu,
  onOpenProfile,
  onOpenQuests
}: GameWorldOverlayProps) {
  return (
    <>
      {isMapActive && <Joystick onInputChange={onJoystickInput} />}

      {loadingFinished && (
        <MapAttribution visible={isMapActive}>
          <GameToastStack toasts={toasts} onDismiss={onDismissToast} />
        </MapAttribution>
      )}

      {!loadingFinished && (
        <LoadingScreen
          error={error}
          locationReady={locationReady}
          playerSessionReady={playerSessionReady}
          mapReady={mapReady}
          pointsOfInterestReady={pointsOfInterestReady}
          onRetry={onRetryLocation}
          onFinished={onLoadingFinished}
        />
      )}

      {isMapActive && <MainMenuButton onClick={onOpenMenu} />}
      {isMapActive && <QuestsButton onClick={onOpenQuests} />}

      {isMapActive && (
        <PlayerProfileButton
          name={profileName}
          experience={experience}
          onClick={onOpenProfile}
        />
      )}
    </>
  )
})
