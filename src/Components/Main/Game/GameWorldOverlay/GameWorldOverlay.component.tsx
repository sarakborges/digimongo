import { memo } from 'react'

import type { GameToast } from '../../../../Types'
import { GameToastStack } from '../GameToastStack'
import { Joystick } from '../Joystick'
import { LoadingScreen } from '../LoadingScreen'
import { MainMenuButton } from '../MainMenuButton'
import { MapAttribution } from '../MapAttribution'
import { PlayerProfileButton } from '../PlayerProfileButton'
import { QuestsButton } from '../QuestsButton'

import './GameWorldOverlay.style.css'

type GameWorldOverlayProps = {
  isMapActive: boolean
  loadingFinished: boolean
  error: string
  locationReady: boolean
  playerSessionReady: boolean
  mapReady: boolean
  pointsOfInterestReady: boolean
  profileName: string
  experience: number
  toasts: GameToast[]
  onJoystickInput: (input: { x: number; y: number }) => void
  onRetryLocation: () => void
  onLoadingFinished: () => void
  onDismissToast: (toastId: number) => void
  onOpenMenu: () => void
  onOpenProfile: () => void
  onOpenQuests: () => void
}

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
    <div className="game-world-overlay">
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
    </div>
  )
})
