import type { ComponentProps } from 'react'

import { GameMenuLayer } from '@/Components/Main/Game/GameMenuLayer'
import type { GameSceneController } from '@/Components/Main/Game/GameScene/GameScene.type'

export function getGameMenuLayerProps(
  controller: GameSceneController,
  onLogout: () => void
): ComponentProps<typeof GameMenuLayer> {
  const { activeGameScreen } = controller
  const isMenuScreen =
    activeGameScreen === 'menu' ||
    activeGameScreen === 'profile' ||
    activeGameScreen === 'inventory' ||
    activeGameScreen === 'encyclopedia' ||
    activeGameScreen === 'research' ||
    activeGameScreen === 'quests'

  return {
    screen: isMenuScreen ? activeGameScreen : null,
    onNavigate: controller.transitionTo,
    onLogout,
    notifyGameEvent: controller.notifyGameEvent
  }
}
