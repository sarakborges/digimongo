import type { ComponentProps } from 'react'

import type { GameSceneController } from '../GameScene/GameScene.type'
import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import { GameMenuLayer } from '../GameMenuLayer'

export function getGameMenuLayerProps(
  controller: GameSceneController
): ComponentProps<typeof GameMenuLayer> {
  const { profile, activeGameScreen } = controller

  return {
    screen:
      activeGameScreen === 'menu' ||
      activeGameScreen === 'profile' ||
      activeGameScreen === 'encyclopedia' || activeGameScreen === 'research' || activeGameScreen === 'quests'
        ? activeGameScreen
        : null,
    speciesById: DIGIMON_SPECIES,
    playerName: profile.name,
    experience: profile.experience,
    digitalEnergy: profile.digitalEnergy,
    codeFragments: profile.codeFragments,
    discoveredPatternsCount: profile.discoveredPatterns.length,
    statistics: profile.statistics,
    showResearchIntroduction: !profile.seenPages.includes('research'),
    showQuestsIntroduction: !profile.seenPages.includes('quests'),
    onCloseMenu: controller.handleCloseMenu,
    onOpenDigimons: controller.handleOpenCollection,
    onOpenEncyclopedia: controller.handleOpenEncyclopedia,
    onOpenResearch: controller.handleOpenResearch,
    onBackToMap: controller.handleReturnToMap,
    onDismissResearchIntroduction: () => controller.markPageSeen('research'),
    onDismissQuestsIntroduction: () => controller.markPageSeen('quests'),
    onCloseProfile: controller.handleCloseProfile,
    onBackToMenu: controller.handleBackToMenu
  }
}
