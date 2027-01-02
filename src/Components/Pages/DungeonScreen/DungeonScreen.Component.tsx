import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { useFirstVisitIntroduction } from '@/Helpers/Systems/Profile/Index'
import { useWorldInteractionExit } from '@/Helpers/Systems/World/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { FirstVisitIntroductionModal } from '@/Components/Organisms/FirstVisitIntroductionModal/Index'
import { WorldPointDetails } from '@/Components/Organisms/WorldPointDetails/Index'

export function DungeonScreen() {
  const { showIntroduction, handleContinue } =
    useFirstVisitIntroduction('dungeon')
  const point = useWorldInteractionStore((state) => state.selectedDungeon)
  const setSelectedDungeon = useWorldInteractionStore(
    (state) => state.setSelectedDungeon
  )
  const handleExit = useWorldInteractionExit(setSelectedDungeon)

  if (!point) return null

  return (
    <WorldPointDetails
      variant="dungeon"
      point={point}
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_POI_BACK_LABEL')}
          onClick={handleExit}
        />
      }
    >
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_DUNGEON_INTRODUCTION_TITLE')}
          description={getTexts('GAME_DUNGEON_INTRODUCTION_DESCRIPTION')}
          onContinue={handleContinue}
        />
      )}
    </WorldPointDetails>
  )
}
