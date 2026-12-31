import { memo } from 'react'

import { FaExclamation } from 'react-icons/fa'
import { FaBars } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useGameNavigation } from '@/Helpers/Systems/Navigation'
import { useGameNotificationsStore } from '@/stores/gameNotifications.store'

import { ToastStack } from '@/Components/organisms/ToastStack'
import type { WorldOverlayProps } from '@/Components/organisms/WorldOverlay/WorldOverlay.type'
import { Joystick } from '@/Components/atoms/Joystick'
import { MapActionButton } from '@/Components/atoms/MapActionButton'
import { MapAttribution } from '@/Components/atoms/MapAttribution'
import { PlayerProfileButton } from '@/Components/molecules/PlayerProfileButton'

export const WorldOverlay = memo(function WorldOverlay({
  isMapActive,
  onJoystickInput
}: WorldOverlayProps) {
  const navigation = useGameNavigation()
  const toasts = useGameNotificationsStore((state) => state.gameToasts)
  const dismissGameToast = useGameNotificationsStore(
    (state) => state.dismissGameToast
  )

  return (
    <>
      {isMapActive && <Joystick onInputChange={onJoystickInput} />}

      <MapAttribution visible={isMapActive}>
        <ToastStack toasts={toasts} onDismiss={dismissGameToast} />
      </MapAttribution>

      {isMapActive && (
        <MapActionButton
          icon={<FaBars aria-hidden="true" />}
          label={getTexts('GAME_OPEN_MAIN_MENU')}
          position="center"
          onClick={navigation.handleOpenMenu}
        />
      )}
      {isMapActive && (
        <MapActionButton
          icon={<FaExclamation aria-hidden="true" />}
          label={getTexts('GAME_OPEN_QUESTS')}
          position="right"
          onClick={navigation.handleOpenQuests}
          stopPropagation
        />
      )}
      {isMapActive && (
        <PlayerProfileButton onClick={navigation.handleOpenProfile} />
      )}
    </>
  )
})
