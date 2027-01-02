import { memo } from 'react'

import type { WorldOverlayProps } from './WorldOverlay.Type'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { useGameNotificationsStore } from '@/Stores/GameNotifications.Store'
import { FaExclamation } from 'react-icons/fa'
import { FaBars } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language/Index'

import { Joystick } from '@/Components/Atoms/Joystick/Index'
import { MapActionButton } from '@/Components/Atoms/MapActionButton/Index'
import { MapAttribution } from '@/Components/Atoms/MapAttribution/Index'
import { PlayerProfileButton } from '@/Components/Molecules/PlayerProfileButton/Index'
import { ToastStack } from '@/Components/Organisms/ToastStack/Index'

export const WorldOverlay = memo(function WorldOverlay({
  isMapActive,
  onJoystickInput
}: WorldOverlayProps) {
  const handleOpenMenu = useGameNavigationStore((state) => state.handleOpenMenu)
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
      {isMapActive && <PlayerProfileButton onClick={handleOpenProfile} />}
    </>
  )
})
