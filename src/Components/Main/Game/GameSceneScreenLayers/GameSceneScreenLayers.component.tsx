import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import type { useGameController } from '../../../../Helpers/Systems/Game'
import { GameCollectionLayer } from '../GameCollectionLayer'
import { GameMenuLayer } from '../GameMenuLayer'
import { GameTransitionLayer } from '../GameTransitionLayer'

import './GameSceneScreenLayers.style.css'

type GameSceneScreenLayersProps = {
  controller: ReturnType<typeof useGameController>
}

export function GameSceneScreenLayers({
  controller
}: GameSceneScreenLayersProps) {
  const {
    profile,
    collection,
    digitamas,
    selectedDigimon,
    previousDigimon,
    nextDigimon,
    selectedIndex,
    visibleCount,
    handleVisibleIdsChange,
    handleOpenFromCollection,
    handleRename,
    handleTrain,
    handleNavigate,
    handleDecompose,
    saveDigimonCollectionSort,
    levelUpLevel,
    dismissLevelUp,
    captureFlashVisible,
    handleCaptureFlashEnd,
    screenTransitionKey,
    completeTransition,
    activeGameScreen,
    handleCloseMenu,
    handleOpenCollection,
    handleOpenEncyclopedia,
    handleCloseProfile,
    handleBackToMenu,
    returnFromDetails
  } = controller

  return (
    <>
      <GameMenuLayer
        screen={
          activeGameScreen === 'menu' ||
          activeGameScreen === 'profile' ||
          activeGameScreen === 'encyclopedia'
            ? activeGameScreen
            : null
        }
        speciesById={DIGIMON_SPECIES}
        playerName={profile.name}
        experience={profile.experience}
        digitalEnergy={profile.digitalEnergy}
        digimonCount={collection.length}
        onCloseMenu={handleCloseMenu}
        onOpenDigimons={handleOpenCollection}
        onOpenEncyclopedia={handleOpenEncyclopedia}
        onCloseProfile={handleCloseProfile}
        onBackToMenu={handleBackToMenu}
      />

      <GameCollectionLayer
        screen={
          activeGameScreen === 'collection' || activeGameScreen === 'details'
            ? activeGameScreen
            : null
        }
        collection={collection}
        digitamas={digitamas}
        speciesById={DIGIMON_SPECIES}
        sortPreferences={profile.digimonCollectionSort}
        selectedDigimon={selectedDigimon}
        previousDigimon={previousDigimon}
        nextDigimon={nextDigimon}
        digitalEnergy={profile.digitalEnergy}
        speciesCodes={profile.speciesCodes}
        selectedIndex={selectedIndex}
        visibleCount={visibleCount}
        onBack={handleBackToMenu}
        onSelect={handleOpenFromCollection}
        onVisibleIdsChange={handleVisibleIdsChange}
        onSortPreferencesChange={saveDigimonCollectionSort}
        onTrain={handleTrain}
        onRename={handleRename}
        onBackFromDetails={returnFromDetails}
        onDecompose={handleDecompose}
        onNavigate={handleNavigate}
      />

      <GameTransitionLayer
        captureFlashVisible={captureFlashVisible}
        screenTransitionKey={screenTransitionKey}
        levelUpLevel={levelUpLevel}
        onCaptureFlashEnd={handleCaptureFlashEnd}
        onTransitionEnd={completeTransition}
        onCloseLevelUp={dismissLevelUp}
      />
    </>
  )
}
