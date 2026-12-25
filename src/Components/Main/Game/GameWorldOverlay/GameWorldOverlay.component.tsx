import { memo } from 'react'

import { GameToastStack } from '../GameToastStack'
import { Joystick } from '../Joystick'
import { LoadingScreen } from '../LoadingScreen'
import { MainMenuButton } from '../MainMenuButton'
import { MapAttribution } from '../MapAttribution'
import { PlayerProfileButton } from '../PlayerProfileButton'
import { QuestsButton } from '../QuestsButton'
import type { GameWorldOverlayProps } from './GameWorldOverlay.type'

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
