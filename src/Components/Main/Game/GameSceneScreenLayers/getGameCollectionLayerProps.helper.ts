import type { ComponentProps } from 'react'

import { GameCollectionLayer } from '../GameCollectionLayer'
import type { GameSceneController } from '../GameScene/GameScene.type'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'

export function getGameCollectionLayerProps(
  controller: GameSceneController
): ComponentProps<typeof GameCollectionLayer> {
  const { profile, activeGameScreen } = controller

  return {
    screen:
      activeGameScreen === 'collection' || activeGameScreen === 'details'
        ? activeGameScreen
        : null,
    collection: controller.collection,
    digitamas: controller.digitamas,
    speciesById: DIGIMON_SPECIES,
    sortPreferences: profile.digimonCollectionSort,
    selectedDigimon: controller.selectedDigimon,
    previousDigimon: controller.previousDigimon,
    nextDigimon: controller.nextDigimon,
    digitalEnergy: profile.digitalEnergy,
    speciesCodes: profile.speciesCodes,
    fieldCodes: profile.fieldCodes ?? {},
    attributeCodes: profile.attributeCodes ?? {},
    selectedIndex: controller.selectedIndex,
    visibleCount: controller.visibleCount,
    onBack: controller.handleBackToMenu,
    onSelect: controller.handleOpenFromCollection,
    onVisibleIdsChange: controller.handleVisibleIdsChange,
    onSortPreferencesChange: controller.saveDigimonCollectionSort,
    onTrain: controller.handleTrain,
    onEvolve: controller.handleEvolve,
    onRename: controller.handleRename,
    onBackFromDetails: controller.returnFromDetails,
    onDecompose: controller.handleDecompose,
    onNavigate: controller.handleNavigate
  }
}
