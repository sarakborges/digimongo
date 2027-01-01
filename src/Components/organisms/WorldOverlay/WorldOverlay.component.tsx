import { memo } from 'react'

import { FaExclamation } from 'react-icons/fa'
import { FaBars } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { useGameNotificationsStore } from '@/stores/gameNotifications.store'

import { ToastStack } from '@/Components/organisms/ToastStack/Index'
import type { WorldOverlayProps } from '@/Components/organisms/WorldOverlay/WorldOverlay.type'
import { Joystick } from '@/Components/atoms/Joystick/Index'
import { MapActionButton } from '@/Components/atoms/MapActionButton/Index'
import { MapAttribution } from '@/Components/atoms/MapAttribution/Index'
import { PlayerProfileButton } from '@/Components/molecules/PlayerProfileButton/Index'

export const WorldOverlay = memo(function WorldOverlay({
  isMapActive,
  onJoystickInput
}: WorldOverlayProps) {
  const handleOpenMenu = useGameNavigationStore(
    (state) => state.handleOpenMenu
  )
  const handleOpenQuests = useGameNavigationStore(
    (state) => state.handleOpenQuests
  )
  const handleOpenProfile = useGameNavigationStore(
    (state) => state.handleOpenProfile
  )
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
          onClick={handleOpenMenu}
        />
      )}
      {isMapActive && (
        <MapActionButton
          icon={<FaExclamation aria-hidden="true" />}
          label={getTexts('GAME_OPEN_QUESTS')}
          position="right"
          onClick={handleOpenQuests}
          stopPropagation
        />
      )}
      {isMapActive && (
        <PlayerProfileButton onClick={handleOpenProfile} />
      )}
    </>
  )
})
