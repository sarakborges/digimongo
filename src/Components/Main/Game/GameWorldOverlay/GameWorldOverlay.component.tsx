import { memo } from 'react'

import { GameToastStack } from '@/Components/Main/Game/GameToastStack'
import type { GameWorldOverlayProps } from '@/Components/Main/Game/GameWorldOverlay/GameWorldOverlay.type'
import { Joystick } from '@/Components/Main/Game/Joystick'
import { MainMenuButton } from '@/Components/Main/Game/MainMenuButton'
import { MapAttribution } from '@/Components/Main/Game/MapAttribution'
import { PlayerProfileButton } from '@/Components/Main/Game/PlayerProfileButton'
import { QuestsButton } from '@/Components/Main/Game/QuestsButton'

export const GameWorldOverlay = memo(function GameWorldOverlay({
  isMapActive,
  toasts,
  onJoystickInput,
  onDismissToast,
  onOpenMenu,
  onOpenProfile,
  onOpenQuests
}: GameWorldOverlayProps) {
  return (
    <>
      {isMapActive && <Joystick onInputChange={onJoystickInput} />}

      <MapAttribution visible={isMapActive}>
        <GameToastStack toasts={toasts} onDismiss={onDismissToast} />
      </MapAttribution>

      {isMapActive && <MainMenuButton onClick={onOpenMenu} />}
      {isMapActive && <QuestsButton onClick={onOpenQuests} />}

      {isMapActive && <PlayerProfileButton onClick={onOpenProfile} />}
    </>
  )
})
