import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { FirstVisitIntroductionModal } from '@/Components/Organisms/FirstVisitIntroductionModal/Index'
import { WorldPointDetails } from '@/Components/Organisms/WorldPointDetails/Index'

export function DungeonScreen() {
  const { profile, markDungeonIntroductionSeen } = usePlayerProfile()
  const point = useWorldInteractionStore((state) => state.selectedDungeon)
  const setSelectedDungeon = useWorldInteractionStore(
    (state) => state.setSelectedDungeon
  )
  const triggerTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )

  if (!point) return null

  return (
    <WorldPointDetails
      variant="dungeon"
      point={point}
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_POI_BACK_LABEL')}
          onClick={() => {
            setSelectedDungeon(null)
            triggerTransition()
          }}
        />
      }
    >
      {!profile?.seenPages.includes('dungeon') && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_DUNGEON_INTRODUCTION_TITLE')}
          description={getTexts('GAME_DUNGEON_INTRODUCTION_DESCRIPTION')}
          onContinue={markDungeonIntroductionSeen}
        />
      )}
    </WorldPointDetails>
  )
}
