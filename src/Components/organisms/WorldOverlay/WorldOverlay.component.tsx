import { memo } from 'react'

import { GameToastStack } from '@/Components/Main/Game/GameToastStack'
import type { WorldOverlayProps } from '@/Components/organisms/WorldOverlay/WorldOverlay.type'
import { Joystick } from '@/Components/Main/Game/Joystick'
import { MainMenuButton } from '@/Components/Main/Game/MainMenuButton'
import { MapAttribution } from '@/Components/Main/Game/MapAttribution'
import { PlayerProfileButton } from '@/Components/Main/Game/PlayerProfileButton'
import { QuestsButton } from '@/Components/Main/Game/QuestsButton'

export const WorldOverlay = memo(function WorldOverlay({
  isMapActive,
  toasts,
  onJoystickInput,
  onDismissToast,
  onNavigate
}: WorldOverlayProps) {
  return (
    <>
      {isMapActive && <Joystick onInputChange={onJoystickInput} />}

      <MapAttribution visible={isMapActive}>
        <GameToastStack toasts={toasts} onDismiss={onDismissToast} />
      </MapAttribution>

      {isMapActive && <MainMenuButton onClick={() => onNavigate('menu')} />}
      {isMapActive && <QuestsButton onClick={() => onNavigate('quests')} />}

      {isMapActive && (
        <PlayerProfileButton onClick={() => onNavigate('profile')} />
      )}
    </>
  )
})
