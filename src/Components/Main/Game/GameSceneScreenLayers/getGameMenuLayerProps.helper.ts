import type { ComponentProps } from 'react'

import { GameMenuLayer } from '../GameMenuLayer'
import type { GameSceneController } from '../GameScene/GameScene.type'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'

export function getGameMenuLayerProps(
  controller: GameSceneController,
  onLogout: () => void
): ComponentProps<typeof GameMenuLayer> {
  const { profile, activeGameScreen } = controller
  const isMenuScreen =
    activeGameScreen === 'menu' ||
    activeGameScreen === 'profile' ||
    activeGameScreen === 'inventory' ||
    activeGameScreen === 'encyclopedia' ||
    activeGameScreen === 'research' ||
    activeGameScreen === 'quests'

  return {
    screen: isMenuScreen ? activeGameScreen : null,
    speciesById: DIGIMON_SPECIES,
    playerName: profile.name,
    experience: profile.experience,
    digitalEnergy: profile.digitalEnergy,
    codeFragments: profile.codeFragments,
    discoveredPatternsCount: profile.discoveredPatterns.length,
    statistics: profile.statistics,
    dailyStreaks: profile.dailyStreaks ?? {
      captures: { lastDate: '', days: 0 },
      accessPoints: { lastDate: '', days: 0 }
    },
    showEncyclopediaIntroduction: !profile.seenPages.includes('encyclopedia'),
    showResearchIntroduction: !profile.seenPages.includes('research'),
    showQuestsIntroduction: !profile.seenPages.includes('quests'),
    onCloseMenu: controller.handleCloseMenu,
    onLogout,
    onOpenDigimons: controller.handleOpenCollection,
    onOpenInventory: controller.handleOpenInventory,
    onOpenEncyclopedia: controller.handleOpenEncyclopedia,
    onOpenResearch: controller.handleOpenResearch,
    onDismissEncyclopediaIntroduction: () =>
      controller.markPageSeen('encyclopedia'),
    onDismissResearchIntroduction: () => controller.markPageSeen('research'),
    onDismissQuestsIntroduction: () => controller.markPageSeen('quests'),
    onRenamePlayerName: controller.renamePlayerName,
    notifyGameEvent: controller.notifyGameEvent,
    onCloseProfile: controller.handleCloseProfile,
    onBackToMenu: controller.handleBackToMenu
  }
}
