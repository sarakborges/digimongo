import type { ComponentProps } from 'react'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import type { GameSceneController } from '../GameScene/GameScene.type'
import { GameMenuLayer } from '../GameMenuLayer'

export function getGameMenuLayerProps(
  controller: GameSceneController
): ComponentProps<typeof GameMenuLayer> {
  const { profile, activeGameScreen } = controller

  return {
    screen:
      activeGameScreen === 'menu' ||
      activeGameScreen === 'profile' ||
      activeGameScreen === 'encyclopedia'
        ? activeGameScreen
        : null,
    speciesById: DIGIMON_SPECIES,
    playerName: profile.name,
    experience: profile.experience,
    digitalEnergy: profile.digitalEnergy,
    codeFragments: profile.codeFragments,
    statistics: profile.statistics,
    onCloseMenu: controller.handleCloseMenu,
    onOpenDigimons: controller.handleOpenCollection,
    onOpenEncyclopedia: controller.handleOpenEncyclopedia,
    onCloseProfile: controller.handleCloseProfile,
    onBackToMenu: controller.handleBackToMenu
  }
}
