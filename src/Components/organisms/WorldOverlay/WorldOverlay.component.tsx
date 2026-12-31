import { memo } from 'react'

import { useGameNavigation } from '@/Helpers/Systems/Navigation'

import { ToastStack } from '@/Components/organisms/ToastStack'
import type { WorldOverlayProps } from '@/Components/organisms/WorldOverlay/WorldOverlay.type'
import { Joystick } from '@/Components/atoms/Joystick'
import { MapAttribution } from '@/Components/atoms/MapAttribution'
import { MainMenuButton } from '@/Components/atoms/MainMenuButton'
import { PlayerProfileButton } from '@/Components/molecules/PlayerProfileButton'
import { QuestsButton } from '@/Components/atoms/QuestsButton'

export const WorldOverlay = memo(function WorldOverlay({
  isMapActive,
  toasts,
  onJoystickInput,
  onDismissToast
}: WorldOverlayProps) {
  const navigation = useGameNavigation()

  return (
    <>
      {isMapActive && <Joystick onInputChange={onJoystickInput} />}

      <MapAttribution visible={isMapActive}>
        <ToastStack toasts={toasts} onDismiss={onDismissToast} />
      </MapAttribution>

      {isMapActive && (
        <MainMenuButton onClick={navigation.handleOpenMenu} />
      )}
      {isMapActive && (
        <QuestsButton onClick={navigation.handleOpenQuests} />
      )}

      {isMapActive && (
        <PlayerProfileButton onClick={navigation.handleOpenProfile} />
      )}
    </>
  )
})
