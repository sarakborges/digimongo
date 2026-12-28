import type { ComponentProps } from 'react'

import { GameCollectionLayer } from '@/Components/Main/Game/GameCollectionLayer'
import type { GameSceneController } from '@/Components/Main/Game/GameScene/GameScene.type'

export function getGameCollectionLayerProps(
  controller: GameSceneController
): ComponentProps<typeof GameCollectionLayer> {
  const { activeGameScreen } = controller

  return {
    screen:
      activeGameScreen === 'collection' || activeGameScreen === 'details'
        ? activeGameScreen
        : null,
    selectedDigimon: controller.selectedDigimon,
    previousDigimon: controller.previousDigimon,
    nextDigimon: controller.nextDigimon,
    selectedIndex: controller.selectedIndex,
    visibleCount: controller.visibleCount,
    onBack: controller.handleBackToMenu,
    onSelect: controller.handleOpenFromCollection,
    onVisibleIdsChange: controller.handleVisibleIdsChange,
    onTrain: controller.handleTrain,
    onEvolve: controller.handleEvolve,
    onRename: controller.handleRename,
    onBackFromDetails: controller.returnFromDetails,
    onDecompose: controller.handleDecompose,
    onNavigate: controller.handleNavigate
  }
}
